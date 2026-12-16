import json
import os
from datetime import datetime
from flask import Flask, jsonify, request, send_from_directory
from werkzeug.utils import secure_filename

app = Flask(__name__)

# 20 MB maximum upload limit (matches registration form's 20 MB limit)
app.config["MAX_CONTENT_LENGTH"] = 20 * 1024 * 1024

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
DATA_FILE = os.path.join(BASE_DIR, "registrations.json")
os.makedirs(UPLOAD_DIR, exist_ok=True)


def val(form, key):
    raw = form.get(key, "")
    return raw.strip() if isinstance(raw, str) else ""


def checked(form, key):
    return key in form


def save_uploaded_file(file_obj, tag):
    if not file_obj or not file_obj.filename:
        return None
    safe_name = secure_filename(file_obj.filename) or "upload"
    stamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    stored_name = f"{tag}_{stamp}_{safe_name}"
    file_obj.save(os.path.join(UPLOAD_DIR, stored_name))
    return stored_name


def read_all_registrations():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        try:
            loaded = json.load(f)
            return loaded if isinstance(loaded, list) else []
        except json.JSONDecodeError:
            return []


def write_all_registrations(records):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(records, f, indent=2, ensure_ascii=False)


@app.post("/api/register")
def api_register():
    form = request.form
    files = request.files

    profile_photo_name = save_uploaded_file(files.get("profilePhoto"), "profilePhoto")
    gov_id_file_name = save_uploaded_file(files.get("govIdFile"), "govIdFile")

    same_addr = checked(form, "sameAddressCheck")

    pres_address = {
        "presHouse": val(form, "presHouse"),
        "presStreet": val(form, "presStreet"),
        "presLandmark": val(form, "presLandmark"),
        "presState": val(form, "presState"),
        "presDistrict": val(form, "presDistrict"),
        "presCity": val(form, "presCity"),
        "presPin": val(form, "presPin"),
    }

    perm_address = (
        {
            "permHouse": pres_address["presHouse"],
            "permStreet": pres_address["presStreet"],
            "permLandmark": pres_address["presLandmark"],
            "permState": pres_address["presState"],
            "permDistrict": pres_address["presDistrict"],
            "permCity": pres_address["presCity"],
            "permPin": pres_address["presPin"],
        }
        if same_addr
        else {
            "permHouse": val(form, "permHouse"),
            "permStreet": val(form, "permStreet"),
            "permLandmark": val(form, "permLandmark"),
            "permState": val(form, "permState"),
            "permDistrict": val(form, "permDistrict"),
            "permCity": val(form, "permCity"),
            "permPin": val(form, "permPin"),
        }
    )

    record = {
        "submittedAt": datetime.now().isoformat(),
        "profilePhoto": profile_photo_name,
        "govIdType": val(form, "govIdType"),
        "govIdFile": gov_id_file_name,
        "firstName": val(form, "firstName"),
        "lastName": val(form, "lastName"),
        "guardianRelation": val(form, "guardianRelation"),
        "guardianName": val(form, "guardianName"),
        "dob": val(form, "dob"),
        "gender": val(form, "gender"),
        "mobileNumber": val(form, "mobileNumber"),
        "emailAddress": val(form, "emailAddress"),
        "vehicleType": val(form, "vehicleType"),
        "vehicleNumber": val(form, "vehicleNumber"),
        "presentAddress": pres_address,
        "sameAddressCheck": same_addr,
        "permanentAddress": perm_address,
        "qualification": val(form, "qualification"),
        "studyPurpose": val(form, "studyPurpose"),
        "planSelect": val(form, "planSelect"),
        "customHours": val(form, "customHours"),
        "customFromTime": val(form, "customFromTime"),
        "customToTime": val(form, "customToTime"),
        "agreementCheck": checked(form, "agreementCheck"),
    }

    if not record["firstName"] or not record["mobileNumber"]:
        return (
            jsonify(
                {
                    "ok": False,
                    "error": "firstName aur mobileNumber dono zaroori hain.",
                }
            ),
            400,
        )

    records = read_all_registrations()
    record["registrationId"] = f"CL-{len(records) + 1:04d}"
    records.append(record)
    write_all_registrations(records)

    return (
        jsonify(
            {
                "ok": True,
                "message": "Registration data aur files save ho gayi hain.",
                "registrationId": record["registrationId"],
                "record": record,
            }
        ),
        201,
    )


@app.get("/api/registrations")
def api_registrations():
    records = read_all_registrations()
    return jsonify({"ok": True, "count": len(records), "records": records})


@app.errorhandler(413)
def file_too_large(_err):
    return (
        jsonify(
            {
                "ok": False,
                "error": "Har file ka size 20 MB se zyada nahi hona chahiye.",
            }
        ),
        413,
    )


@app.get("/")
def index_file():
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/<path:filename>")
def static_file(filename):
    normalized = os.path.normpath(filename)
    if normalized.startswith("..") or normalized.startswith("uploads") or normalized == "registrations.json":
        return jsonify({"ok": False, "error": "Access denied"}), 403
    return send_from_directory(BASE_DIR, normalized)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
