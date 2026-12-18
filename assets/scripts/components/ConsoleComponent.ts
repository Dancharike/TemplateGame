import {Component, component, Input, Debug} from "@engine";
import {ConsoleSettings} from "../settings/ConsoleSettings";

@component("ConsoleComponent", "Console")
export class ConsoleComponent extends Component
{
    private static _console: ConsoleSettings | null = null;

    protected override onStart(): void
    {
        ConsoleComponent._console ??= new ConsoleSettings();
        Debug.setConsole(ConsoleComponent._console);
    }

    protected override onUpdate(): void
    {
        if(Input.isActionDown("toggle_console"))
        {
            Debug.toggleConsole();
        }
    }
}
