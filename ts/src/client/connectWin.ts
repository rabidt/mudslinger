import { Socket } from "./socket";

export class ConnectWin {
    private socket: Socket;

    private $win: JQuery<HTMLElement>;
    private $connectButton: JQuery<HTMLElement>;
    private $hostInput: JQuery<HTMLElement>;
    private $portInput: JQuery<HTMLElement>;

    constructor(socket: Socket) {
        this.socket = socket;

        let win = document.createElement("div");
        win.style.display = "none";
        win.className = "winConnect";
        document.body.appendChild(win);

        win.innerHTML = `
        <!--header-->
        <div>CONNECTION</div>
        <!--content-->
        <div>
            <table style="margin-left: auto;margin-right: auto;margin-top: auto;margin-bottom: auto">
                <tr>
                    <td>Host: </td>
                    <td colspan=2><input size=40 class="winConnect-inputHost"></td>
                </tr>
                <tr>
                    <td>Port: </td>
                    <td><input size=10 class="winConnect-inputPort"></td>
                    <td><button class="winConnect-btnConnect" style="height:100%;width:100%">CONNECT</button></td>
                </tr>
            </table>
        </div>
        `;

        this.$win = $(win) as JQuery<HTMLElement>;
        this.$connectButton = $(win.getElementsByClassName("winConnect-btnConnect")[0]) as JQuery<HTMLElement>;
        this.$hostInput = $(win.getElementsByClassName("winConnect-inputHost")[0]) as JQuery<HTMLElement>;
        this.$portInput = $(win.getElementsByClassName("winConnect-inputPort")[0]) as JQuery<HTMLElement>;

        (<any>this.$win).jqxWindow({width: 450, height: 150});
        this.$connectButton.click(this.handleConnectButtonClick.bind(this));
    }

    private handleConnectButtonClick() {
        let host: string = (this.$hostInput.val() as string).trim();
        let port: number = Number((this.$portInput.val() as string).trim());

        this.socket.openTelnet(host, port);

        this.hide();
    }

    public show() {
        (<any>this.$win).jqxWindow("open");
        (<any>this.$win).jqxWindow('bringToFront');
    }

    private hide() {
        (<any>this.$win).jqxWindow("close");
    }
}
