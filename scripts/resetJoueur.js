function main(c)
{
    var players = c.getServer().getAllPlayers().toArray();
    c.getServer().getStates().setNumber('players', players.length)
    if(c.getServer().getStates().getNumber('teamSize') <= 0){
        c.getSubject().executeCommand('/mp hud morph @p scoreboardFFA 4 {Max:12,Color:16777041,DisplayName:"nbplayer",Label:"'+players.length+'",Name:"label",ForcedSettings:0b}')
    } else {
        c.getSubject().executeCommand('/mp hud morph @p scoreboard 4 {Max:12,Color:16777041,DisplayName:"nbplayer",Label:"'+players.length+'",Name:"label",ForcedSettings:0b}')
    }
}