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



# FileName: pathResolution_ST.py
# File Variant: Statically Typed Python
# File URL: https://github.com/CCRI-Cyberknights/CCMCC/blob/main/Oct-2026/pathResolution_ST.py
# License: MIT
# Copyright (c) 2026 Nicholas Franciosi
# Project URL: https://github.com/CCRI-Cyberknights/CCMCC



from pathlib import Path
from typing import Optional, Dict

# Takes folder names and maps them to integers representing the number of sublevels from root.
folderSublevelFromRootMap: Dict[str, int] = {
    'src': 1
}

def fromHereToRoot(dirname: str) -> Optional[Path]:
    """
    How many .. do we need to get from the current folder to root?
    Using the current directory, go backwards in the directory the exact amount to get the root.
    
    :param dirname: The PATH to the folder we are looking up.
    :return: The path from the current folder to root (e.g., '../../..'), or None on error
    
    :raises ValueError: If folder name is not found in sublevel map
    """

    # gets the name of the crrent folder from the path (basically the last folder in the path)
    folderName: str = Path(dirname).name

    # Conditional to check if the folder name is in the sublevel map (if it exists)
    if (folderName in folderSublevelFromRootMap):

        # disctionary lookup
        depth: int = folderSublevelFromRootMap.get(folderName)
        # builds number of dots needed based on depth
        dots: list = ['..'] * depth

        # returns the path (.resolve() makes the path absolute and cross platform)
        return Path(dirname, *dots).resolve()

    # If the folder name is not in the sublevel map (if it doesnt exist)
    else:
        # Throw error
        error_msg: str = f"NotFoundError (foldername '{folderName}' not found in sublevel Map)"
        raise ValueError(error_msg)


    

#    ░█░█░█▀█░▀█▀░▀█▀░░░▀█▀░█▀▀░█▀▀░▀█▀
#    ░█░█░█░█░░█░░░█░░░░░█░░█▀▀░▀▀█░░█░
#    ░▀▀▀░▀░▀░▀▀▀░░▀░░░░░▀░░▀▀▀░▀▀▀░░▀░
if __name__ == '__main__':
    # Units Tests only Execute when file is run directly: python {filename}.py

    # Linux OS Specific PATH
    print(fromHereToRoot('/app/src'))

    # Mac OS Specific PATH
    print(fromHereToRoot('C:/app/src'))

    # Windows OS Specific PATH
    print(fromHereToRoot('C:\\app\\src'))