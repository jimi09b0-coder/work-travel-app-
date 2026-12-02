# WorkWay Smart — Android release signing

The repository can build debug APKs and unsigned release bundles automatically. A production Android release must be signed with a persistent private upload key. Do not commit the keystore or passwords to this repository and do not paste them into chat.

## One-time setup

1. Create an Android upload keystore and securely back it up. Keep the same keystore for every future app update.
2. Convert the keystore file to one Base64 line locally:
   - Linux/macOS: `base64 -w 0 upload-key.jks` (on macOS, use `base64 upload-key.jks | tr -d '\\n'`).
   - Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("upload-key.jks"))`
3. Open the GitHub repository **Settings → Secrets and variables → Actions → New repository secret**.
4. Add these four repository secrets:
   - `ANDROID_KEYSTORE_BASE64`: the Base64 text of the keystore.
   - `ANDROID_KEYSTORE_PASSWORD`: keystore password.
   - `ANDROID_KEY_ALIAS`: the key alias.
   - `ANDROID_KEY_PASSWORD`: key password.
5. Keep an offline backup of the keystore and passwords. If the upload key is lost, future updates can be difficult or impossible depending on Play App Signing setup.

## Build a signed release

1. Open the repository **Actions** tab.
2. Select **Build signed WorkWay Smart Android release**.
3. Choose **Run workflow** on the `main` branch.
4. Wait for all signing and verification steps to pass.
5. Download the `WorkWay-Smart-Signed-Android-Release` artifact. It contains a signed APK for device testing and a signed AAB for Play Console upload.

The workflow deliberately fails before building if any required secret is missing. It does not create a temporary signing key, because that would make later updates unsafe.
