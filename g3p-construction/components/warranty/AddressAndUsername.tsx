"use client";

import { useState } from "react";
import { USERNAME_MAX, suggestUsername } from "@/lib/warranty";
import { Field } from "./ui";

/**
 * Address and username inputs. On the create form the username follows the
 * house number until someone types in the username field.
 */
export default function AddressAndUsername({
  idPrefix,
  address = "",
  loginCode,
}: {
  idPrefix: string;
  address?: string;
  loginCode?: string;
}) {
  const isNew = loginCode === undefined;
  const [username, setUsername] = useState(loginCode ?? "");
  const [edited, setEdited] = useState(!isNew);
  return (
    <>
      <Field
        id={`${idPrefix}-address`}
        name="address"
        label="Property Address"
        required
        maxLength={300}
        defaultValue={address}
        onChange={(event) => {
          if (!edited) setUsername(suggestUsername(event.target.value));
        }}
      />
      <div>
        <Field
          id={`${idPrefix}-loginCode`}
          name="loginCode"
          label="Username"
          required={!isNew}
          maxLength={USERNAME_MAX}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          pattern="[A-Za-z0-9.\- ]+"
          title="Letters, numbers, dots, and hyphens only"
          aria-describedby={`${idPrefix}-loginCode-help`}
          value={username}
          onChange={(event) => {
            setEdited(true);
            setUsername(event.target.value);
          }}
        />
        <p id={`${idPrefix}-loginCode-help`} className="mt-2 text-sm leading-relaxed text-muted">
          {isNew
            ? "GalindoGroup + house number. Must be unique. Leave blank for a random LW- code."
            : "Tell the buyer if you change this. Capitalization does not matter at login."}
        </p>
      </div>
    </>
  );
}
