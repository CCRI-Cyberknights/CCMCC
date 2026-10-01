//  ██████╗  ██████╗████████╗              ██████╗  ██████╗ ██████╗  ██████╗ 
// ██╔═══██╗██╔════╝╚══██╔══╝              ╚════██╗██╔═████╗╚════██╗██╔════╝ 
// ██║   ██║██║        ██║       █████╗     █████╔╝██║██╔██║ █████╔╝███████╗ 
// ██║   ██║██║        ██║       ╚════╝    ██╔═══╝ ████╔╝██║██╔═══╝ ██╔═══██╗
// ╚██████╔╝╚██████╗   ██║                 ███████╗╚██████╔╝███████╗╚██████╔╝
//  ╚═════╝  ╚═════╝   ╚═╝                 ╚══════╝ ╚═════╝ ╚══════╝ ╚═════╝ 

//  ██████╗ ██████╗ ███╗   ██╗████████╗██████╗ ██╗██████╗ ██╗   ██╗████████╗██╗ ██████╗ ███╗   ██╗
// ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██║██╔══██╗██║   ██║╚══██╔══╝██║██╔═══██╗████╗  ██║
// ██║     ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║██████╔╝██║   ██║   ██║   ██║██║   ██║██╔██╗ ██║
// ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║██╔══██╗██║   ██║   ██║   ██║██║   ██║██║╚██╗██║
// ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║██║██████╔╝╚██████╔╝   ██║   ██║╚██████╔╝██║ ╚████║
//  ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═════╝  ╚═════╝    ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝

import path from 'path';

// Takes folder names and converts to ints representing the number of sublevels from root.
const folderSublevelFromRootMap: Record<string, number> = {
    'src': 1
}

/**
 * How many .. do we need to get from the current folder to root?
 * Using the current directory, go backwards in the directory the exact amount to get the root.
 * 
 * @param {string} dirname - The __dirname variable from the file calling this function.
 * @returns {string} - The path from the current folder to root (e.g. "../../..").
 */
function fromHereToRoot(dirname: string) {
    const folderName: string = dirname.split(path.sep).pop() || ''; // Direct array access
    
    if (folderName in folderSublevelFromRootMap) {
        const depth: number = folderSublevelFromRootMap[folderName] || 0;

        let dots: string = '';
        for (let dotsToAdd: number = 0; dotsToAdd < depth; dotsToAdd++) {
            dots += path.sep + '..';
        }
        
        return path.join(dirname, dots);
    } else {
        return { succsess: false, error: "NotFoundError, (foldername not found in sublevel Map)"};
    }
}