{
  description = "SZZ Study System dev environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs {
          inherit system;
          config.allowUnfreePredicate = pkg: builtins.elem (pkgs.lib.getName pkg) [ "claude-code" ];
        };
      in
      {
        devShells.default = pkgs.mkShell {
          packages = with pkgs; [
            nodejs_22
            claude-code
          ];

          shellHook = ''
            if [ ! -d progress-app/node_modules ]; then
              echo "Installing progress-app dependencies..."
              npm --prefix progress-app install
            fi
            echo "szz-slop-control dev environment"
            echo "  npm --prefix progress-app run dev   start dashboard on :6767"
            echo "  claude                              start Claude Code"
          '';
        };
      }
    );
}
