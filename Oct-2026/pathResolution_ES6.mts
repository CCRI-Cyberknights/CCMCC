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



// FileName: pathResolution_ES6.mts
// File Variant: ES6
// File URL: https://github.com/CCRI-Cyberknights/CCMCC/blob/main/Oct-2026/pathResolution_ES6.mts
// License: MIT
// Copyright (c) 2026 Nicholas Franciosi
// Project URL: https://github.com/CCRI-Cyberknights/CCMCC



import path from 'path';
import { pathToFileURL } from 'url';

// Takes folder names and maps them to integers representing the number of sublevels from root.
const folderSublevelFromRootMap: Record<string, number> = {
    'src': 1
}

/**
 * How many .. do we need to get from the current folder to root?
 * Using the current directory, go backwards in the directory the exact amount to get the root.
 * 
 * @param {string} dirname - The PATH to the folder we are looking up.
 * @returns {string} - The path from the current folder to root (e.g. "../../..").
 */
function fromHereToRoot(dirname: string) {

    // gets the name of the crrent folder from the path (basically the last folder in the path);
    const folderName: string = dirname.split(path.sep).pop() || ''; 
    
    // Conditional, checks If the folder name is in the sublevel map (if it exist)
    if (folderName in folderSublevelFromRootMap) {
        // disctionary lookup
        const depth: number = folderSublevelFromRootMap[folderName] || 0;

        // builds number of dots needed based on depth
        let dots: string = '';
        for (let dotsToAdd: number = 0; dotsToAdd < depth; dotsToAdd++) {
            dots += path.sep + '..';
        }
        
        // returns the path
        return path.join(dirname, dots);

    // If the folder name is not in the sublevel map (if it doesnt exist)
    } else {
        return { succsess: false, error: `NotFoundError, (foldername ${folderName} not found in sublevel Map)`};
    }
}

// Exports (Allows file to be imported from other files)
export { fromHereToRoot };



//   ░█░█░█▀█░▀█▀░▀█▀░░░▀█▀░█▀▀░█▀▀░▀█▀
//   ░█░█░█░█░░█░░░█░░░░░█░░█▀▀░▀▀█░░█░
//   ░▀▀▀░▀░▀░▀▀▀░░▀░░░░░▀░░▀▀▀░▀▀▀░░▀░
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    // Units Tests only Execute when file is run directly.

    // Linux OS Specific PATH
    console.log(fromHereToRoot("C:/root/src"));

    // Mac OS Specific PATH
    console.log(fromHereToRoot("C:/root/src"));

    // Windows OS Specific PATH
    console.log(fromHereToRoot("C:/\\root/\\src"));
}