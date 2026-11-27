import { SCHOOLS } from "@/data/schools";

const SCHOOL_CHARTER_BANNER_ENABLED = true;
const SCHOOL_CHARTER_FORM_URL = "https://forms.gle/xYBFUvaex5veaQ2FA";

const rawFormUrl =
  import.meta.env.NEXT_PUBLIC_SCHOOL_CHARTER_FORM_URL?.trim() ?? "";

// 2026-27 uses an external Google Form; this can later point to a native charter system.
export const schoolCharterConfig = {
  enabled: SCHOOL_CHARTER_BANNER_ENABLED,
  academicYear: "2026–27",
  formName: "School Census & Charter",
  formUrl: rawFormUrl || SCHOOL_CHARTER_FORM_URL || undefined,
};

const numberFormatter = new Intl.NumberFormat("en-US");
const highSchools = SCHOOLS.filter(
  (school) => school.leagueDivision !== "IMSEN",
);
const middleSchools = SCHOOLS.filter(
  (school) => school.leagueDivision === "IMSEN",
);
const countTeams = (schools: typeof SCHOOLS) =>
  schools.reduce((total, school) => total + school.teams, 0);
const countMembers = (schools: typeof SCHOOLS) =>
  schools.reduce((total, school) => total + school.members, 0);

const memberSchoolCount = SCHOOLS.length;
const studentMemberCount = countMembers(SCHOOLS);
const displayedStudentCount = Math.round(studentMemberCount / 50) * 50;
const teamCount = countTeams(SCHOOLS);

export const schoolNetworkConfig = {
  memberSchoolCount,
  studentMemberCount,
  displayedStudentCount,
  teamCount,
  schoolsFieldingTeams: SCHOOLS.filter((school) => school.teams > 0).length,
  schoolsWithRosteredStudents: SCHOOLS.filter((school) => school.members > 0)
    .length,
  highSchools: {
    count: highSchools.length,
    students: countMembers(highSchools),
    teams: countTeams(highSchools),
  },
  middleSchools: {
    count: middleSchools.length,
    students: countMembers(middleSchools),
    teams: countTeams(middleSchools),
  },
  connectedSchoolsCopy: `This season, IEN serves ${numberFormatter.format(memberSchoolCount)} member schools and about ${numberFormatter.format(displayedStudentCount)} students, fielding ${numberFormatter.format(teamCount)} teams.`,
  rosterDefinitionCopy:
    "Students served reflects each school's rostered esports members in LeagueOS.",
};

export function getSchoolNetworkStat() {
  return {
    value: numberFormatter.format(schoolNetworkConfig.memberSchoolCount),
    label: "Member Schools",
  };
}

export function getStudentNetworkStat() {
  return {
    value: numberFormatter.format(schoolNetworkConfig.displayedStudentCount),
    label: "Students Served",
  };
}

export function getTeamNetworkStat() {
  return {
    value: numberFormatter.format(schoolNetworkConfig.teamCount),
    label: "Teams",
  };
}

if (
  import.meta.env.DEV &&
  schoolCharterConfig.enabled &&
  !schoolCharterConfig.formUrl
) {
  console.warn(
    "NEXT_PUBLIC_SCHOOL_CHARTER_FORM_URL is not set. School charter buttons are disabled until a Google Form URL is configured.",
  );
}
