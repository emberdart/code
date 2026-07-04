with import <nixpkgs> {};
runCommand "js" {
    buildInputs = [
        nodejs
        npm-check-updates
        python3 # for npm stuff
        yarn # haven't decided yet
    ];
} ""
