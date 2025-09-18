function main(c)
{
    var inventory = c.getSubject().getInventory();
    var hotBarIndex = c.getSubject().getHotbarIndex();
    //inventory.removeStack(hotBarIndex);
    c.scheduleScript("reGive", 1);
    //c.getSubject().dropItem()
}

function reGive(c){
    var inventory = c.getSubject().getInventory();
    var hotBarIndex = c.getSubject().getHotbarIndex();
    var first = inventory.getStack(hotBarIndex);
    if (first.isEmpty() || first.getItem().getId() == "minecraft:purpur_block")
    {
        inventory.setStack(hotBarIndex, mappet.createBlockItem("minecraft:purpur_block", 64));
    }
}