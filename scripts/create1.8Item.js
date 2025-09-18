function main(c)
{
    // Assuming that c.getSubject() is a player
var inventory = c.getSubject().getInventory();
var first = inventory.getStack(0);

c.send(first.getData())
}