# CCMCC
*Cyber Club Monthly Code Contribution*,
Oct - 2026                                                                                   
---
---
## Core Problem - Pathresolution
Observe the following project structure,

      /root
        |
        |
        |----- /code
                |
                |----- /utilities
                |----- /components
                            |----- prompter.js

        |----- /media
                |----- icon.png

        |----- main.js

In this code example, we have a simple app where a ``prompter.js`` file will ask the user for their name.\
``main.js`` asks the prompt within itself by importing the prompter file.

Sound simple enough?\
Heres the problem.

Lets assume we add a new folder at the root.

      /root
        |----- /config
                   |----- config.json
                
This new folder has a file in it holding settings for the app.\
The question is what if this file needs to be referenced by multiple code files?\
each file will have to somehow import the file into the code so that it can reference it.\
In order to do this from ``prompter.js``, we can do the following,

    "C:\Users\117nf\Documents\root\config\config.json"
*OR*

    "D:\Repository\myProject\root\config\config.json"

    (it just depends on where we put our apps code)

But what happens if we give this software to another user?\
Will the path be the same on their machine?\
Not unless they perfectly match the PATH.

This means
* The windows account username needs to match 117nf\
*OR*
* The entire custom PATH needs to match (including the drive letter)

This is the problem with using absolute PATHs in software,\
it makes the software not portable.

The ultimate solution to this is to utilize relative PATHs, where the path to a resource is based on its offset to another resource.

because ``main.js`` in our code example is at the same level as ``/root``, the following path are technically both right,

    "C:/Users/117nf/Documents/root/config/config.json"
*OR*

    "./config/config.json"

and from the prompter, these paths are the same as well.

    "C:/Users/117nf/Documents/root/config/config.json"
*OR*

    "../../config/config.json"

And this bring us to the core issue.

**The number of ../ we need to go back in a relative path to get to a resource is dependent on that resources offset from root.**

As you can see,\
even though config.json does not change location, depending on what code file needs it,\
the amount we have to go back before we can tunnel in towards it varies depending on code file location. 

## Soltuion = Path Resolution
If "../" goes backwards in a path towards the root project folder,\
how many do we need to get all the way back to a projects root folder?\
It obviously depends on how deep in the folders structure the executing file is.

If a file is 3 levels deep in a folder, it can get to root using "../../../"\
If a file is 1 level deep in a folder, it can get to root using "../"

So what if we could figure out how many ../'s we need for each folder in our project?,\
That would mean any file in any folder would be able to make its way back to root.\
meaning we dont need to worry about path issues if all files can resolve to the same root path, then tunnel in to the resource they need.

This would be great, but how could we do this?


### like this,
    levelsFromRootMap = {
        "media": 1,
        "code": 2
    }

We create a dictionary where each key is the name of a folder in our project and the keys value is a number that represents the number of folder levels the key is from root. 

### Explanation:
Each folder is hardcoded once such that
folder names map to the number of directory levels the folder is from root. 

    So,
    /media = "../"
    /code = "../../"

This can then be referenced directly in code using lookup syntax for a dictionary,
assume folderName = "code"

    Python
    folderSublevelFromRootMap.get(folderName)

    JS
    folderSublevelFromRootMap[folderName]

    Return value
    2


## Contribution - fromHereToRoot()
This monthly contribution provides a function called fromHereToRoot()\
It takes one parameter and returns a string object.

* parameter {string} | **dirname** - The PATH to the folder we are looking up.
* returns {string} - The path from the current folder to root (e.g. "../../.."). (it basically just returns the root PATH).