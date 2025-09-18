function genererPositions(nbJoueurs, border) {
    var positions = [];
    
    var joueursParLigne = Math.ceil(Math.sqrt(nbJoueurs));
    
    var tailleZone = border * 2; // largeur totale
    var espace = tailleZone / (joueursParLigne + 1); // +1 pour ne pas coller au bord
    
    var startX = -border + espace;
    var startY = -border + espace;
    
    var index = 0;
    for (var i = 0; i < joueursParLigne && index < nbJoueurs; i++) {
        for (var j = 0; j < joueursParLigne && index < nbJoueurs; j++) {
            var x = startX + j * espace;
            var y = startY + i * espace;
            positions.push({x: x, y: y});
            index++;
        }
    }
    
    return positions;
}


function main(c){
    var border = c.getServer().getStates().getNumber('border');
    var players = c.getServer().getAllPlayers().toArray();
    if(!c.getServer().getStates().getNumber('teamSize') > 0){
        var pos = genererPositions(players.length, border);
        var playerCount = 0
        for each (var p in pos) {
            c.getServer().getAllPlayers()[playerCount].setPosition(p.x, 150, p.y)
            c.getServer().getAllPlayers()[playerCount].lockPosition(p.x, 150, p.y)
            playerCount += 1
        }
        c.scheduleScript(40, function (c){
            for each(var player in c.getServer().getAllPlayers()){
                player.unlockPosition()
            }
        }); 
    } else {
        var pos = genererPositions(c.getServer().getStates().getNumber('teamNumber'), border);
        var teamCount = 1
        for each (var p in pos) {
            for each (var player in c.getServer().getAllPlayers()){
                if(player.getStates().getNumber('team') == teamCount){
                    player.setPosition(p.x, 150, p.y)
                    player.lockPosition(p.x, 150, p.y)
                }
            }
            teamCount += 1
        }
        c.scheduleScript(40, function (c){
            for each(var player in c.getServer().getAllPlayers()){
                player.unlockPosition()
            }
        });
    }
}