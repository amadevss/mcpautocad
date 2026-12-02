"""Abre el panel en una ventana propia, sin barra de direcciones ni pestañas.

Usa el modo «aplicación» de Microsoft Edge, que viene con Windows 10 y 11 (o
de Chrome si lo hay). Con un perfil propio, la ventana es un proceso aparte:
cuando el usuario la cierra, el panel también se cierra. Si no hay Edge ni
Chrome, se usa el navegador normal.
"""

from __future__ import annotations

import os
import shutil
import subprocess
import sys
import time
import webbrowser
from pathlib import Path

from . import configuracion

#: Tamaño preferido de la ventana y el mínimo con el que el panel sigue siendo cómodo.
ANCHO, ALTO = 1040, 900
ANCHO_MIN, ALTO_MIN = 420, 560
#: Parte del área de trabajo (pantalla sin la barra de tareas) que puede ocupar la ventana.
MARGEN = 0.92


def area_de_trabajo() -> tuple[int, int, int, int] | None:
    """Área útil de la pantalla principal (x, y, ancho, alto), sin la barra de tareas.

    Este proceso no declara soporte de DPI, así que Windows devuelve píxeles
    lógicos, los mismos que usa ``--window-size``: con la escala al 125 % un
    portátil de 1366 × 768 da unos 1093 × 584. Fuera de Windows devuelve None.
    """
    if sys.platform != "win32":
        return None
    try:
        import ctypes
        from ctypes import wintypes

        rect = wintypes.RECT()
        if not ctypes.windll.user32.SystemParametersInfoW(0x0030, 0, ctypes.byref(rect), 0):  # SPI_GETWORKAREA
            return None
        return rect.left, rect.top, rect.right - rect.left, rect.bottom - rect.top
    except (AttributeError, OSError, ValueError):
        return None


def geometria(area: tuple[int, int, int, int] | None = None) -> tuple[int, int, int | None, int | None]:
    """Tamaño y posición de la ventana: (ancho, alto, x, y), centrada y sin salirse de la pantalla.

    Sin área conocida devuelve el tamaño preferido y deja que el navegador la coloque (x, y = None).
    """
    if area is None:
        return ANCHO, ALTO, None, None
    x, y, ancho_area, alto_area = area
    ancho = max(min(ANCHO, int(ancho_area * MARGEN)), min(ANCHO_MIN, ancho_area))
    alto = max(min(ALTO, int(alto_area * MARGEN)), min(ALTO_MIN, alto_area))
    return ancho, alto, x + (ancho_area - ancho) // 2, y + (alto_area - alto) // 2


def candidatos() -> list[Path]:
    """Dónde suele estar un navegador que sabe abrir ventanas de aplicación."""
    propio = os.environ.get("MCPAUTOCAD_NAVEGADOR", "").strip()  # para pruebas
    if propio:
        return [Path(propio)]
    if sys.platform == "win32":
        bases = [os.environ.get(v) for v in ("ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA")]
        relativos = [r"Microsoft\Edge\Application\msedge.exe", r"Google\Chrome\Application\chrome.exe"]
        return [Path(b) / r for r in relativos for b in bases if b]
    nombres = ["microsoft-edge", "google-chrome", "chromium", "chromium-browser"]
    return [Path(p) for p in (shutil.which(n) for n in nombres) if p]


def buscar_navegador() -> Path | None:
    return next((p for p in candidatos() if p.exists()), None)


def perfil() -> Path:
    """Perfil propio del navegador para la ventana (no toca el del usuario)."""
    return configuracion.carpeta_config() / "ventana"


def comando(navegador: Path, url: str, area: tuple[int, int, int, int] | None = None) -> list[str]:
    ancho, alto, x, y = geometria(area if area is not None else area_de_trabajo())
    posicion = [] if x is None else [f"--window-position={x},{y}"]
    return [str(navegador), f"--app={url}", f"--user-data-dir={perfil()}", f"--window-size={ancho},{alto}", *posicion,
            "--no-first-run", "--no-default-browser-check", "--disable-sync",
            # Sin la oferta de traducir la página (el panel ya está en español).
            "--lang=es-ES", "--disable-features=Translate,msTranslate"]


def abrir(url: str) -> subprocess.Popen | None:
    """Abre la ventana. Devuelve el proceso, o None si se usó el navegador normal."""
    navegador = buscar_navegador()
    if navegador is not None:
        try:
            perfil().mkdir(parents=True, exist_ok=True)
            return subprocess.Popen(comando(navegador, url), stdout=subprocess.DEVNULL,
                                    stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL)
        except OSError:
            pass
    webbrowser.open(url)
    return None


def esperar_cierre(proceso: subprocess.Popen, al_cerrar, minimo: float = 4.0) -> None:
    """Llama a ``al_cerrar`` cuando el usuario cierra la ventana.

    Si el proceso termina enseguida (menos de ``minimo`` segundos), es que otra
    ventana del mismo perfil ya estaba abierta y se le pasó la página: entonces
    no se cierra nada.
    """
    inicio = time.monotonic()
    proceso.wait()
    if time.monotonic() - inicio >= minimo:
        al_cerrar()
