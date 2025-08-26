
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
   "blacksmith.badge.unlocked"]

var player = BukkitPlayer;
var permissionCount = 0;


function permission() {

  for (var i = 0; i < requiredPermissions.length; i++) {
    if (player.hasPermission(requiredPermissions[i])) {
        permissionCount++;
    }
}

var progress = permissionCount + "&6/10";
return progress;
}

permission();