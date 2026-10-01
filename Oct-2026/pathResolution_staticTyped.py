#  ██████╗  ██████╗████████╗              ██████╗  ██████╗ ██████╗  ██████╗ 
# ██╔═══██╗██╔════╝╚══██╔══╝              ╚════██╗██╔═████╗╚════██╗██╔════╝ 
# ██║   ██║██║        ██║       █████╗     █████╔╝██║██╔██║ █████╔╝███████╗ 
# ██║   ██║██║        ██║       ╚════╝    ██╔═══╝ ████╔╝██║██╔═══╝ ██╔═══██╗
# ╚██████╔╝╚██████╗   ██║                 ███████╗╚██████╔╝███████╗╚██████╔╝
#  ╚═════╝  ╚═════╝   ╚═╝                 ╚══════╝ ╚═════╝ ╚══════╝ ╚═════╝ 

#  ██████╗ ██████╗ ███╗   ██╗████████╗██████╗ ██╗██████╗ ██╗   ██╗████████╗██╗ ██████╗ ███╗   ██╗
# ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██║██╔══██╗██║   ██║╚══██╔══╝██║██╔═══██╗████╗  ██║
# ██║     ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║██████╔╝██║   ██║   ██║   ██║██║   ██║██╔██╗ ██║
# ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║██╔══██╗██║   ██║   ██║   ██║██║   ██║██║╚██╗██║
# ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║██║██████╔╝╚██████╔╝   ██║   ██║╚██████╔╝██║ ╚████║
#  ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═════╝  ╚═════╝    ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝

from pathlib import Path
from typing import Optional, Dict

# Takes folder names and converts to ints representing the number of sublevels from root.
folderSublevelFromRootMap: Dict[str, int] = {
    'src': 1
}

def fromHereToRoot(dirname: str) -> Optional[Path]:
    """
    How many .. do we need to get from the current folder to root?
    Using the current directory, go backwards in the directory the exact amount to get the root.
    
    @param dirname - The directory path (e.g., '/app/src')
    @returns Path - The path from the current folder to root (e.g., '../../..'), or None on error
    
    @raises ValueError: If folder name is not found in sublevel map
    """
    parts: list = dirname.split('/')
    folderName: str = parts[-1]

    if (folderName in folderSublevelFromRootMap):
        depth: int = folderSublevelFromRootMap.get(folderName)
        dots: Path = Path(*['..'] * depth)

        return Path(dirname, *dots)
    else:
        error_msg: str = f"NotFoundError (foldername '{folderName}' not found in sublevel Map)"
        raise ValueError(error_msg)
