set -euo pipefail
export HOME="$(mktemp -d "$PWD/.session-XXXXXX")"
export PATH="$PWD/node_modules/.bin:$PATH"
mkdir "$HOME/empty" "$HOME/audit"
knolo-box init --config "$HOME/box.json" --skills "$PWD/notes" --managed-skills "$HOME/empty" --agent publisher
knolo-box build --config "$HOME/box.json"
box="$HOME/.knolo/box"
knolo verify "$box/skills.v5"
pin=$(node -p "require(process.env.HOME+'/.knolo/box/pins.json').scopes.skills.sha256")
knolo mount add "sha256:$pin" --path "$box/skills.v5" --policy "$box/policy.json" --config "$HOME/mcp.json" --id skills --agent receiver --audit-dir "$HOME/audit"
node query.mjs
mkdir "$HOME/proof"
cp "$box/skills.v5" "$box/policy.json" "$box/pins.json" "$HOME/proof/"
for receipt in "$HOME"/audit/qr_*.json; do
 id=$(basename "$receipt" .json)
 file="$HOME/proof/$id.json"
 knolo receipt export "$id" --config "$HOME/mcp.json" --out "$file"
 knolo receipt verify "$file" --pack "$box/skills.v5" > "$file.verify"
 knolo receipt cite "$file" --pack "$box/skills.v5" > "$file.cite"
done
echo "$HOME/proof"
