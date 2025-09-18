function main(c)
{
    var border = c.getServer().getStates().getNumber('border');
     c.getSubject().executeCommand('/mp hud morph @a scoreboardFFA 3 {Max:53,Color:16777041,DisplayName:"border",Label:"'+border+'",Name:"label",ForcedSettings:0b}')
}