# CCMCC
*Cyber Club Monthly Code Contribution*,
Oct - 2026                                                                                   
---
---


## Path Resolution - fromHereToRoot()

    If ".." goes backwards in a path towards the root project folder, 
    how many do we need to get all the way back to a projects root folder?

    It obviously depends on how deep in the folders structure the executing file is.
    If a file is 3 levels deep in a folder, it can get to root using "../../../"

    So what if we could figure out, how many ..'s we need for each folder in our project, and just add that
    amount of ..'s to the path so that every file can resolve to root.
    meaning we dont need to worry about path issues if all files can resolve to the same root path.

    this would be great, but how could we do this?

### like this,
    levelsFromRootMap = {
        "media": 1,
        "source": 2
    }

### Explanation:
    each folder is hardcoded once such that
    folder names map to the number of directory levels the folder is from root. 

    So,
    /media = "../"
    /source = "../../"