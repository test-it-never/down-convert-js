// wscript.exe or cscript.exe
// Put this in shell:sendto

////////////////
var prog = "D:/App/ffmpeg-master-latest-win64-gpl/bin/ffmpeg.exe";
////////////////

var args = WScript.Arguments;
var shell = new ActiveXObject("WScript.shell");
var fso = new ActiveXObject('Scripting.FileSystemObject');

////////////////

var path = args(0);
var name0 = fso.GetBaseName(path);
var name1 = fso.GetExtensionName(path);
var parent = fso. GetParentFolderName(path);
var newname = parent + "/" +name0 + "-downscaled." + name1
var command = prog + " -i \"" + path + "\" -vf scale=128:72 -threads 6 \"" + newname + "\""

// WScript.Echo(command); // //
// shell.Exec("clip").StdIn.Write(command);

shell.Run(command, 1, true);

// shell.Run("explorer " + parent);
