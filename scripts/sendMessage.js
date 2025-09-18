function main(c)
{
    if(c.getSubject().getStates().getNumber('host') == 1){
        var players = c.getServer().getAllPlayers();
        var message = mappet.createCompound();
        message.setString("text", "[Host] <"+c.getSubject().getName() + "> " + c.getValue('message'));
        message.setString("color", "red");
        for (var i in players){
            players[i].sendRaw(message);
        }
    } else if(!c.getServer().getStates().getNumber('timer') >= 1 || c.getServer().getStates().getNumber('chatEnable') == 1) {
        if(c.getServer().getStates().getNumber('teamSize') > 0){
            var players = c.getServer().getAllPlayers();
            var message = mappet.createCompound();
            var playerTeam = c.getSubject().getStates().getNumber('team')
            var teamName = c.getServer().getStates().getString('teamName'+playerTeam)
            message.setString("text", "["+teamName+"] <"+c.getSubject().getName() + "> " + c.getValue('message'));
            //message.setString("color", "1111");
            for (var i in players){
                players[i].sendRaw(message);
            }
        } else {
            c.send("<"+c.getSubject().getName() + "> " + c.getValue('message'))
        }
    }
}