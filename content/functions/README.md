# Function entries

Store one structured file per named function or tightly defined function family. Use lowercase kebab-case filenames, for example `bessel-j.yaml`.

Start from `_template.yaml` and validate against `schemas/function-entry.schema.json`. Do not duplicate large shared identities across entries; link to canonical records under `mathematics/identities/`.

An entry's `status` must reflect its actual review state. New entries should begin as `draft`.
