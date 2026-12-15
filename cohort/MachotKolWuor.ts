interface CohortMember{
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}
const me: CohortMember = {
    name: "Melvin Wuor",
    location: "Nakuru, Kenya",
    goals: ["learn full-stack development", "build real project"],
    githubUrl:"https://github.com/MachotKolWuor"
};

function introduce(member: CohortMember): string{
    return "Hi, I am " + member.name + " from " + member.location + " and my goals are to " + member.goals.join(", ") + ".";
}

console.log(introduce(me));