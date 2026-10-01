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

# Takes folder names and converts to ints representing the number of sublevels from root.
folderSublevelFromRootMap = {
    'src': 1
}

def fromHereToRoot(dirname):
    """
    How many .. do we need to get from the current folder to root?
    Using the current directory, go backwards in the directory the exact amount to get the root.
    
    @param dirname - The directory path (e.g., '/app/src')
    @returns Path - The path from the current folder to root (e.g., '../../..'), or None on error
    
    @raises ValueError: If folder name is not found in sublevel map
    """
    parts = dirname.split('/')
    folderName = parts[-1]

    if (folderName in folderSublevelFromRootMap):
        depth = folderSublevelFromRootMap.get(folderName)
        dots = Path(*['..'] * depth)

        return Path(dirname, *dots)
    else:
        error_msg = f"NotFoundError (foldername '{folderName}' not found in sublevel Map)"
        raise ValueError(error_msg)
