var requiredPermissions = [
    "killer.badge.unlocked",
    "hunter.badge.unlocked",
    "miner.badge.unlocked",
    "builder.badge.unlocked",
    "explorer.badge.unlocked",
    "glider.badge.unlocked",
    "lumberjack.badge.unlocked",
    "farmer.badge.unlocked",
    "fisherman.badge.unlocked",
    "blacksmith.badge.unlocked"
];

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
