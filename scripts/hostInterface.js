function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var trackpad = ui.toggle("CutClean", c.getServer().getStates().getNumber('cutClean')).id("cutClean");
    var trackpad2 = ui.toggle("HasteyBoys", c.getServer().getStates().getNumber('hasteyBoys')).id("hasteyBoys");
    var trackpad3 = ui.toggle("NoRod", c.getServer().getStates().getNumber('noRod')).id("noRod");
    var trackpad4 = ui.toggle("SafeMiner", c.getServer().getStates().getNumber('safeMiner')).id("safeMiner");
    var trackpad10 = ui.toggle("ChatEnable", c.getServer().getStates().getNumber('chatEnable')).id("chatEnable");
    var trackpad12 = ui.toggle("NoFire", c.getServer().getStates().getNumber('noFire')).id("noFire");
    var trackpad13 = ui.toggle("BetaZombie", c.getServer().getStates().getNumber('betaZombie')).id("betaZombie");
    var trackpad15 = ui.toggle("NoShield", c.getServer().getStates().getNumber('noShield')).id("noShield");
    var label = ui.label("Scénarios");
    var label10 = ui.label("DiamondLimit : ")
    var label2 = ui.label("Configuration de la partie");
    var label3 = ui.label("Activation du Pvp (en minutes) : ");
    var label4 = ui.label("Taille de bordure (en block) : ");
    var label5 = ui.label("Meetup bordure (en minutes) : ");
    var label6 = ui.label("Commandes Utiles :");
    var label7 = ui.label("UHC Start :");
    var label8 = ui.label("UHC Stop :");
    var label9 = ui.label("Final Heal :");
    var label11 = ui.label("Nombre de joueurs par équipes :");
    var label12 = ui.label("DimensionBus : ")
    var trackpad5 = ui.trackpad(c.getServer().getStates().getNumber('seuilPvp')/60).id("pvp").limit(0, 10000000, true);
    var trackpad6 = ui.trackpad(c.getServer().getStates().getNumber('borderInitial')).id("border").limit(0, 10000000, true);
    var trackpad7 = ui.trackpad(c.getServer().getStates().getNumber('seuilMeetup')/60).id("meetup").limit(0, 10000000, true);
    var trackpad8 = ui.trackpad(c.getServer().getStates().getNumber('diamondLimit')).id("diamond").limit(0, 10000000, true);
    var trackpad9 = ui.trackpad(c.getServer().getStates().getNumber('teamSize')).id("teamSize").limit(0, 10000000, true);
    var trackpad14 = ui.trackpad(c.getServer().getStates().getNumber('dimensionBus')).id("dimensionBus").limit(0, 10000000, true);
    var button = ui.button("!start").id("start");
    var button2 = ui.button("!stop").id("stop");
    var button3 = ui.button("!fh").id("fh");
    var startX = 0.5;  // point de départ sur X
    var startY = 0.9;  // position Y fixe
    var espaceX = 0.03; // espacement horizontal

    for (var i = 0; i < 9; i++) {
        var slot = ui.item().id("stack" + (i+1)); // id différent pour chaque slot
        slot.rxy(startX + (i * espaceX), startY).wh(24, 24).anchor(0.5);
        slot.stack(mappet.createItem(mappet.createCompound(c.getServer().getStates().getString('inventorySlotstack' + (i+1)))))
    }
    var startX = 0.5;
    startY = 0.83
    for (var i = 9; i < 18; i++) {
        var slot = ui.item().id("stack" + (i+1)); // id différent pour chaque slot
        slot.rxy(startX + ((i-9) * espaceX), startY).wh(24, 24).anchor(0.5);
        slot.stack(mappet.createItem(mappet.createCompound(c.getServer().getStates().getString('inventorySlotstack' + (i+1)))))
    }
    var startX = 0.5;
    startY = 0.775
    for (var i = 18; i < 27; i++) {
        var slot = ui.item().id("stack" + (i+1)); // id différent pour chaque slot
        slot.rxy(startX + ((i-18) * espaceX), startY).wh(24, 24).anchor(0.5);
        slot.stack(mappet.createItem(mappet.createCompound(c.getServer().getStates().getString('inventorySlotstack' + (i+1)))))
    }
    var startX = 0.5;
    startY = 0.72
    for (var i = 27; i < 36; i++) {
        var slot = ui.item().id("stack" + (i+1)); // id différent pour chaque slot
        slot.rxy(startX + ((i-27) * espaceX), startY).wh(24, 24).anchor(0.5);
        slot.stack(mappet.createItem(mappet.createCompound(c.getServer().getStates().getString('inventorySlotstack' + (i+1)))))
    }
    label.rxy(0.15, 0.30).wh(100, 20).anchor(0.5);
    label.color(0x00ee22).background(0x88000000).labelAnchor(0.5);
    label2.rxy(0.468, 0.30).wh(100, 20).anchor(0.5);
    label2.color(0x00ee22).background(0x88000000).labelAnchor(0.5);
    label3.rxy(0.35, 0.36).wh(100, 20).anchor(0.5);
    label4.rxy(0.35, 0.41).wh(100, 20).anchor(0.5);
    label5.rxy(0.35, 0.46).wh(100, 20).anchor(0.5);
    label6.rxy(0.8, 0.30).wh(100, 20).anchor(0.5);
    label6.color(0x00ee22).background(0x88000000).labelAnchor(0.5);
    label7.rxy(0.75, 0.36).wh(100, 20).anchor(0.5);
    label8.rxy(0.75, 0.41).wh(100, 20).anchor(0.5);
    label9.rxy(0.75, 0.46).wh(100, 20).anchor(0.5);
    label10.rxy(0.12, 0.56).wh(100, 20).anchor(0.5);
    label11.rxy(0.35, 0.51).wh(100, 20).anchor(0.5);
    label12.rxy(0.12, 0.712).wh(100, 20).anchor(0.5);
    trackpad.rxy(0.15, 0.35).wh(160, 20).anchor(0.5);
    trackpad2.rxy(0.15, 0.40).wh(160, 20).anchor(0.5);
    trackpad3.rxy(0.15, 0.45).wh(160, 20).anchor(0.5);
    trackpad4.rxy(0.15, 0.50).wh(160, 20).anchor(0.5);
    trackpad5.rxy(0.56, 0.35).wh(160, 20).anchor(0.5);
    trackpad6.rxy(0.56, 0.40).wh(160, 20).anchor(0.5);
    trackpad7.rxy(0.56, 0.45).wh(160, 20).anchor(0.5);
    trackpad8.rxy(0.189, 0.55).wh(80, 20).anchor(0.5);
    trackpad9.rxy(0.56, 0.5).wh(160, 20).anchor(0.5);
    trackpad10.rxy(0.56, 0.55).wh(160, 20).anchor(0.5);
    trackpad12.rxy(0.15, 0.6).wh(160, 20).anchor(0.5);
    trackpad13.rxy(0.15, 0.65).wh(160, 20).anchor(0.5);
    trackpad14.rxy(0.189, 0.70).wh(80, 20).anchor(0.5);
    trackpad15.rxy(0.15, 0.75).wh(160, 20).anchor(0.5);
    button.rxy(0.85, 0.35).wh(80, 20).anchor(0.5);
    button2.rxy(0.85, 0.4).wh(80, 20).anchor(0.5);
    button3.rxy(0.85, 0.45).wh(80, 20).anchor(0.5);
    c.getSubject().openUI(ui);
}

function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    var data = uiContext.getData();

    if (uiContext.getLast() === "cutClean")
    {
        c.getServer().getStates().setNumber('cutClean', uiContext.getData().getBoolean("cutClean"))
    }
    if (uiContext.getLast() === "betaZombie")
    {
        c.getServer().getStates().setNumber('betaZombie', uiContext.getData().getBoolean("betaZombie"))
    }
    if (uiContext.getLast() === "noFire")
    {
        c.getServer().getStates().setNumber('noFire', uiContext.getData().getBoolean("noFire"))
    }
    if (uiContext.getLast() === "noShield")
    {
        c.getServer().getStates().setNumber('noShield', uiContext.getData().getBoolean("noShield"))
    }
    if (uiContext.getLast() === "chatEnable")
    {
        c.getServer().getStates().setNumber('chatEnable', uiContext.getData().getBoolean("chatEnable"))
    }
    if (uiContext.getLast() === "hasteyBoys")
    {
        c.getServer().getStates().setNumber('hasteyBoys', uiContext.getData().getBoolean("hasteyBoys"))
    }
    if (uiContext.getLast() === "noRod")
    {
        c.getServer().getStates().setNumber('noRod', uiContext.getData().getBoolean("noRod"))
    }
    if (uiContext.getLast() === "safeMiner")
    {
        c.getServer().getStates().setNumber('safeMiner', uiContext.getData().getBoolean("safeMiner"))
    }
    if (uiContext.getLast() === "pvp"){
        c.getServer().getStates().setNumber('seuilPvp', uiContext.getData().getInt("pvp")*60)
    }
    if (uiContext.getLast() === "border"){
        c.getServer().getStates().setNumber('borderInitial', uiContext.getData().getInt("border"))
    }
    if (uiContext.getLast() === "teamSize"){
        c.getServer().getStates().setNumber('teamSize', uiContext.getData().getInt("teamSize"))
        c.scheduleScript("equilibrateTeam.js", "main", 1);
    }
    if (uiContext.getLast() === "meetup"){
        c.getServer().getStates().setNumber('seuilMeetup', uiContext.getData().getInt("meetup")*60)
    }
    if (uiContext.getLast() === "start"){
        c.executeCommand('/mp event trigger @p UHCStart')
    }
    if (uiContext.getLast() === "stop"){
        c.executeCommand('/mp event trigger @p stop')
    }
    if (uiContext.getLast() === "fh"){
        c.executeCommand('/mp event trigger @p finalHeal')
    }
    if (uiContext.getLast() === "diamond"){
        c.getServer().getStates().setNumber('diamondLimit', uiContext.getData().getInt("diamond"))
    }
    if (uiContext.getLast() === "dimensionBus"){
        c.getServer().getStates().setNumber('dimensionBus', uiContext.getData().getInt("dimensionBus"))
    }
    if (
        uiContext.getLast() === "stack1"  || uiContext.getLast() === "stack2"  ||
        uiContext.getLast() === "stack3"  || uiContext.getLast() === "stack4"  ||
        uiContext.getLast() === "stack5"  || uiContext.getLast() === "stack6"  ||
        uiContext.getLast() === "stack7"  || uiContext.getLast() === "stack8"  ||
        uiContext.getLast() === "stack9"  || uiContext.getLast() === "stack10" ||
        uiContext.getLast() === "stack11" || uiContext.getLast() === "stack12" ||
        uiContext.getLast() === "stack13" || uiContext.getLast() === "stack14" ||
        uiContext.getLast() === "stack15" || uiContext.getLast() === "stack16" ||
        uiContext.getLast() === "stack17" || uiContext.getLast() === "stack18" ||
        uiContext.getLast() === "stack19" || uiContext.getLast() === "stack20" ||
        uiContext.getLast() === "stack21" || uiContext.getLast() === "stack22" ||
        uiContext.getLast() === "stack23" || uiContext.getLast() === "stack24" ||
        uiContext.getLast() === "stack25" || uiContext.getLast() === "stack26" ||
        uiContext.getLast() === "stack27" || uiContext.getLast() === "stack28" ||
        uiContext.getLast() === "stack29" || uiContext.getLast() === "stack30" ||
        uiContext.getLast() === "stack31" || uiContext.getLast() === "stack32" ||
        uiContext.getLast() === "stack33" || uiContext.getLast() === "stack34" ||
        uiContext.getLast() === "stack35" || uiContext.getLast() === "stack36"
    ) {
        for(var i = 1; i <= 36; i++){
          var toString = uiContext.getLast()
            var itemCompound = uiContext.getData().getCompound(toString);
            c.getServer().getStates().setString('inventorySlot' + toString, itemCompound)
        }
    }
}