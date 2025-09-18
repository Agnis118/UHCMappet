function main(c)
{
    var kills = c.getSubject().getStates().getNumber('kill');
    if(c.getServer().getStates().getNumber('teamSize') <= 0){
        c.getSubject().executeCommand('/mp hud morph @p scoreboardFFA 7 {Max:12,Color:16777041,DisplayName:"nbplayer",Label:"'+kills+'",Name:"label",ForcedSettings:0b}')
    } else {
        c.getSubject().executeCommand('/mp hud morph @p scoreboard 7 {Max:12,Color:16777041,DisplayName:"nbplayer",Label:"'+kills+'",Name:"label",ForcedSettings:0b}')
    }
}