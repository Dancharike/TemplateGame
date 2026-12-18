import {GameObject} from "@engine";
import {MoveComponent} from "../components/MoveComponent";

export class PlayerObject extends GameObject
{
    public constructor()
    {
        super("PlayerObject");
    }

    protected override onCreate(): void
    {
        this.getOrAddComponent(MoveComponent);
    }
}
