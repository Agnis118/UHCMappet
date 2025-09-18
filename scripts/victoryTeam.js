function main(c)
{
    var players = c.getServer().getAllPlayers();

    for (var i = 1; i < players.length ; i++){
        if(players[i].getGameMode() == 0 && players[i - 1].getGameMode() == 0){
            if(players[i - 1].getStates().getNumber('team') != players[i].getStates().getNumber('team')){
                return;
            }
        }
    }
    c.getServer().getStates().setNumber('teamWin', 1)
}