function main(c)
{
    var s = c.getSubject();
    var inventory = s.getInventory()
    
    for(var i = 1 ; i <= 36; i++){
        inventory.setStack(i-1, mappet.createItem(mappet.createCompound(c.getServer().getStates().getString('inventorySlotstack' + i))))
    }
}