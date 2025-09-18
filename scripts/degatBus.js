function main(c) {
    var dimension = c.getSubject().getDimension();
    if(dimension != c.getServer().getStates().getNumber('dimensionBus')){
    c.getSubject().setHp(c.getSubject().getHp() - 1);
    var message = mappet.createCompound();

    message.setString("text", "<Console> Vous prenez des dégâts car vous n'êtes pas dans le bus.");
    message.setString("color", "green");
    //message.setNBT("hoverEvent",'{action:"show_item",value:"{id:\\"minecraft:diamond_hoe\\",Count:1b}"}');
    c.getSubject().sendRaw(message);
    }
}