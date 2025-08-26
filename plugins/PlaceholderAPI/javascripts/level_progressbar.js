var requiredPermissions = [
   "level.1",
   "level.2",
   "level.3",
   "level.4",
   "level.5",
   "level.6",
   "level.7",
   "level.8",
   "level.9",
   "level.10",
   "level.11",
   "level.12",
   "level.13",
   "level.14",
   "level.15",
   "level.16",
   "level.17",
   "level.18",
   "level.19",
   "level.20"
   ]

var player = BukkitPlayer;
var unlockedCount = 0;

function permissionProgress() {
    var unlockedSymbol = "&a⏹";
    var lockedSymbol = "&c⏹";
    var progressBar = "";

  
    for (var i = 0; i < requiredPermissions.length; i++) {
        if (player.hasPermission(requiredPermissions[i])) {
            unlockedCount++;
        }
    }


    for (var j = 0; j < unlockedCount; j++) {
        progressBar += unlockedSymbol;
    }
    for (var k = unlockedCount; k < requiredPermissions.length; k++) {
        progressBar += lockedSymbol;
    }

    return progressBar;
}

permissionProgress();
