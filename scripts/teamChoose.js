function updateMemberList(c){
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();
    uiContext.get('join').visible(true)
    uiContext.get('leave').visible(true)
    uiContext.get('teamName').visible(true)
    uiContext.get('labelTeamName').visible(true)
    uiContext.get('labelTeamMember').visible(true)
    uiContext.get('teamMember').visible(true)
    uiContext.get('teamColor').visible(true)
    var listPlayers = []; 
    var players = c.getServer().getAllPlayers();
    for (var j in players){
        if(players[j].getStates().getNumber('team') == c.getSubject().getStates().getNumber('selectedTeam')){
            if(players[j].getStates().getNumber('chief') == 1 && c.getSubject().getStates().getNumber('team') == c.getSubject().getStates().getNumber('selectedTeam')){
                listPlayers.push(players[j].getName() + ' *');
                uiContext.get('teamName').enabled(true)
                //uiContext.get('teamColor').enabled(true)
            } else {
                listPlayers.push(players[j].getName());
                uiContext.get('teamName').enabled(false)
            }
        }
    }
    uiContext.get('teamMember').setValues(listPlayers)
    for(var i = 1 ; i <= c.getServer().getStates().getNumber('teamSize'); i++){
        uiContext.get('kick'+i).visible(false);
        uiContext.get('promote'+i).visible(false);
    }
    for(var j = 1; j <= c.getServer().getStates().getNumber('teamNumber'); j++){
        if(c.getServer().getStates().has('teamColor'+j)){
            uiContext.get('team'+j).background(c.getServer().getStates().getNumber('teamColor'+j));
        }
        if(c.getServer().getStates().has('teamName'+j)){
            uiContext.get('team'+j).label(c.getServer().getStates().getString('teamName'+j));
        }
        
    }
    uiContext.sendToPlayer();
    return(listPlayers.length)
}

function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    
    var column = ui.column(4, 10);

    column.getCurrent().scroll().xy(10, 0.5).w(140).rh(1);
    
    var label = column.label('Team selection').marginBottom(30).marginTop(30).marginLeft(20)
    label.color(0x00FF00, false);
    var label2 = ui.label('Nom de l\'équipe : ').id('labelTeamName').visible(false);
    label2.xy(200, 30)
    var label3 = ui.label('Membre de l\'équipe').id('labelTeamMember').visible(false);
    label3.xy(200, 64)
    var label4 = ui.label('Couleur de l\'équipe :').id('labelTeamMember').visible(false);
    label4.xy(700, 84)
    var textbox = ui.textbox().id("teamName").tooltip("Si vous êtes le chef de l'équipe, vous pouvez changer son nom.'").enabled(false).visible(false);
    textbox.xy(300, 24).wh(160, 20)
    var strings = ui.stringList([]).id("teamMember").visible(false);
    strings.background(0x88000000).xy(300,60).wh(300, 17 * c.getServer().getStates().getNumber('teamSize'));
    var button = ui.button("Rejoindre").id("join").visible(false);

    button.xy(300, 62 + (17 * c.getServer().getStates().getNumber('teamSize'))).wh(80, 20);
    var button2 = ui.button("Quitter").id("leave").visible(false);
    

    ui.colorPicker(0xffffff).wh(180, 120).xy(700, 100).id('teamColor').visible(false).enabled(false)
    var colorButton = ui.button("").id("colorButton").visible(true).noBackground();

    colorButton.xy(700, 100).wh(180, 120);

    
    for(var i = 1; i <= c.getServer().getStates().getNumber('teamSize'); i++){
        var actionButton = ui.button("Kick").id("kick"+i).visible(false);

        actionButton.xy(560, 44 + (17 * i)).wh(40, 15);
        var actionButton2 = ui.button("Nommer chef").id("promote"+i).visible(false);

        actionButton2.xy(485, 44 + (17 * i)).wh(70, 15);
    }

    button2.xy(420, 62 + (17 * c.getServer().getStates().getNumber('teamSize'))).wh(80, 20);
    for(var j = 1; j <= c.getServer().getStates().getNumber('teamNumber'); j++){

        var button = column.button("Team" + j).id("team"+j)
        button.wh(100, 100);
        if(c.getServer().getStates().has('teamColor'+j)){
            button.background(c.getServer().getStates().getNumber('teamColor'+j));
        }
        if(c.getServer().getStates().has('teamName'+j)){
            button.label(c.getServer().getStates().getString('teamName'+j));
        }
        
    }


    c.getSubject().openUI(ui);
}


function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    for(var i = 1 ; i <= c.getServer().getStates().getNumber('teamNumber'); i++){
        if (uiContext.getLast() === "team"+i){
            c.getSubject().getStates().setNumber('selectedTeam', i);
            updateMemberList(c)
            if(!c.getServer().getStates().has('teamName'+i)){
                uiContext.get('teamName').label('team'+i)
            } else {
                uiContext.get('teamName').label(c.getServer().getStates().getString('teamName'+i))
            }
            for(var i = 1 ; i <= c.getServer().getStates().getNumber('teamSize'); i++){
               uiContext.get('kick'+i).visible(false);
               uiContext.get('promote'+i).visible(false);
            }
            uiContext.sendToPlayer();
        }
    }
    
    if (uiContext.getLast() === "join"){
        c.getSubject().getStates().setNumber('team', c.getSubject().getStates().getNumber('selectedTeam'))
        var actualTeamSize = updateMemberList(c)
        if(actualTeamSize == 1){
            c.getSubject().getStates().setNumber('chief', 1);
        }
        updateMemberList(c)
        uiContext.get('teamMember').setValues(listPlayers)
        uiContext.sendToPlayer();
    }
    
    if (uiContext.getLast() === "leave"){
        c.getSubject().getStates().setNumber('team', 0)
        c.getSubject().leaveTeam()
        c.getSubject().getStates().setNumber('chief', 0);
        updateMemberList(c)
        uiContext.get('teamMember').setValues(listPlayers)
        uiContext.sendToPlayer();
    }
    
    if (uiContext.getLast() === "teamMember"){
        var data = uiContext.getData();
        if(!data.getString("teamMember").contains('*') && c.getSubject().getStates().getNumber('chief') == 1 && c.getSubject().getStates().getNumber('team') == c.getSubject().getStates().getNumber('selectedTeam')){
            updateMemberList(c)
           // c.send()
            uiContext.get('kick'+(data.getInt('teamMember.index')+1)).visible(true);
            uiContext.get('promote'+(data.getInt('teamMember.index')+1)).visible(true);
            uiContext.sendToPlayer();
        }
    }
    
    for(var i = 1 ; i <= c.getServer().getStates().getNumber('teamSize'); i++){
        if (uiContext.getLast() === "kick"+i){
            var data = uiContext.getData();
            c.getServer().getPlayer(data.getString('teamMember')).getStates().setNumber('team', 0);
            updateMemberList(c)
        }
    }
    
    for(var i = 1 ; i <= c.getServer().getStates().getNumber('teamSize'); i++){
        if (uiContext.getLast() === "promote"+i){
            var data = uiContext.getData();
            c.getServer().getPlayer(data.getString('teamMember')).getStates().setNumber('chief', 1);
            c.getSubject().getStates().setNumber('chief', 0 )
            updateMemberList(c)
        }
    }
    
    if(uiContext.getLast() === "teamColor"){
        var data = uiContext.getData();
        c.getServer().getStates().setNumber('teamColor'+c.getSubject().getStates().getNumber('selectedTeam'), data.getInt('teamColor'))
        uiContext.get('teamColor').enabled(false)
        uiContext.get('colorButton').visible(true)
        updateMemberList(c)
        var players = c.getServer().getAllPlayers();
        for (var i in players){
            players[i].executeScript("setScoreboardTeam.js");
        }
    }
    
    if(uiContext.getLast() === "teamName"){
        var data = uiContext.getData();
        c.getServer().getStates().setString('teamName' + c.getSubject().getStates().getNumber('selectedTeam'), data.getString('teamName'))
        updateMemberList(c)
    }
    
    if(uiContext.getLast() === "colorButton" && c.getSubject().getStates().getNumber('team') == c.getSubject().getStates().getNumber('selectedTeam')){
        uiContext.get('colorButton').visible(false)
        uiContext.get('teamColor').enabled(true)
        uiContext.sendToPlayer();
    }
    
    
}