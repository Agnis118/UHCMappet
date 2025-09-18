function main(c)
{
    var players = c.getServer().getAllPlayers();

    for (var i in players){
        if(players[i].getGameMode() == 0){
            c.send('Victoire pour: '+ players[i].getName() + ' !')
        }
    }
}