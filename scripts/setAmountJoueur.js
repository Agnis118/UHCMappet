function main(c)
{
    var players = c.getServer().getStates().getNumber('players')
    if(c.getServer().getStates().getNumber('teamSize') <= 0){
        c.getSubject().executeCommand('/mp hud morph @a scoreboardFFA 4 {Max:12,Color:16777041,DisplayName:"nbplayer",Label:"'+players+'",Name:"label",ForcedSettings:0b}')
    } else {
        c.getSubject().executeCommand('/mp hud morph @a scoreboard 4 {Max:12,Color:16777041,DisplayName:"nbplayer",Label:"'+players+'",Name:"label",ForcedSettings:0b}')
    }
}