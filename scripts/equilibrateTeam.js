function main(c)
{
    var teamSize = c.getServer().getStates().getNumber('teamSize');
    if(!teamSize <= 0){
        var players = c.getServer().getStates().getNumber('players');
        var result = Math.ceil(players/teamSize)
        c.getServer().getStates().setNumber('teamNumber', result)
    } else {
        c.getServer().getStates().setNumber('teamNumber', 0)
    }
}