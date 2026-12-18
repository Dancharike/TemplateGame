import {DebugConsole, UIWindowButtons, Anchor, Color, Screen} from "@engine";

export class ConsoleSettings extends DebugConsole
{
    public constructor()
    {
        super(Anchor.BottomLeft, Screen.logicalWidth, Screen.logicalHeight / 3, UIWindowButtons.None);
        this.visible = false;
        this.fillWidth = true;
        this.relHeight = 1/3;
        this.isDraggable = false;
        this.isResizable = false;

        this.bgColor = new Color(0.08, 0.08, 0.10, 0.97);
        this.headerColor = new Color(0.10, 0.10, 0.13, 1.0);
        this.borderColor = new Color(0.22, 0.22, 0.28, 1.0);
        this.titleColor = new Color(0.55, 0.75, 1.0, 1.0);

        this.btnBorderColor = Color.transparent;
        this.minimizeBtnBgColor = Color.transparent;
        this.minimizeBtnHoverColor = new Color(1, 1, 1, 0.08);
        this.minimizeBtnTextColor = new Color(0.6, 0.6, 0.65, 1);
        this.maximizeBtnBgColor = Color.transparent;
        this.maximizeBtnHoverColor = new Color(1, 1, 1, 0.08);
        this.maximizeBtnTextColor = new Color(0.6, 0.6, 0.65, 1);
        this.closeBtnBgColor = Color.transparent;
        this.closeBtnHoverColor = new Color(0.8, 0.1, 0.1, 0.4);
        this.closeBtnTextColor = new Color(0.6, 0.6, 0.65, 1);

        this.inputFieldBgColor = new Color(0.05, 0.05, 0.07, 1.0);
        this.historyPanelColor = Color.transparent;
        this.suggestPanelColor = new Color(0.10, 0.10, 0.14, 1.0);

        this.inputTextColor = new Color(0.55, 0.75, 1.0, 1.0);

        this.welcomeColor = new Color(0.5, 0.5, 0.55, 1.0);
        this.highlightColor = new Color(0.55, 0.75, 1.0, 1.0);
        this.historyColor = new Color(0.85, 0.85, 0.90, 1.0);
        this.suggestionColor = new Color(0.45, 0.45, 0.50, 1.0);
        this.suggestionHover = new Color(0.55, 0.75, 1.0, 1.0);
        this.commandGroupColor = new Color(0.55, 0.75, 1.0, 1.0);
        this.commandDescColor = new Color(0.4, 0.4, 0.45, 1.0);

        this.scrollTrackColor = new Color(0.07, 0.07, 0.09, 1.0);
        this.scrollThumbColor = new Color(0.25, 0.25, 0.35, 1.0);

        this.onClose(() => this.hide());
        this.printWelcome();
    }
}
