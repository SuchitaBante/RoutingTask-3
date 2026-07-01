import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Iuser } from '../models/Iuser';
import { Ires } from '../models/Iproduct.';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }

  userArr = [

    {
      userId: "U206",
      userName: "Neha Joshi",
      userRole: "Data Analyst",
      profileDescription: "Transforms business data into meaningful insights.",
      profileImage: "assets/images/neha joshi.jpeg",
      skills: ["Python", "SQL", "Power BI", "Excel"],
      experienceYears: "1 to 3 Years",
      isActive: true,
      isAddSame: false,
      address: {
        current: {
          city: "Ahmedabad",
          state: "Gujarat",
          country: "India",
          zipcode: "380001"
        },
        permanent: {
          city: "Surat",
          state: "Gujarat",
          country: "India",
          zipcode: "395003"
        }
      }
    },
    {
      userId: "U207",
      userName: "Rahul Sharma",
      userRole: "Java Full Stack Developer",
      profileDescription: "Develops scalable web applications using Java and Angular.",
      profileImage: "assets/images/rahul.jpeg",
      skills: ["Java", "Spring Boot", "Angular", "MySQL"],
      experienceYears: "3 to 5 Years",
      isActive: true,
      isAddSame: true,
      address: {
        current: {
          city: "Pune",
          state: "Maharashtra",
          country: "India",
          zipcode: "411001"
        },
        permanent: {
          city: "Pune",
          state: "Maharashtra",
          country: "India",
          zipcode: "411001"
        }
      }
    },
    {
      userId: "U208",
      userName: "Priya Mehta",
      userRole: "UI/UX Designer",
      profileDescription: "Designs modern and user-friendly interfaces.",
      profileImage: "assets/images/User1.jpeg",
      skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator"],
      experienceYears: "2 to 4 Years",
      isActive: false,
      isAddSame: false,
      address: {
        current: {
          city: "Jaipur",
          state: "Rajasthan",
          country: "India",
          zipcode: "302001"
        },
        permanent: {
          city: "Jodhpur",
          state: "Rajasthan",
          country: "India",
          zipcode: "342001"
        }
      }
    },
    {
      userId: "U209",
      userName: "Amit Verma",
      userRole: "DevOps Engineer",
      profileDescription: "Automates deployment pipelines and cloud infrastructure.",
      profileImage: "assets/images/user4.jpeg",
      skills: ["AWS", "Docker", "Kubernetes", "Jenkins"],
      experienceYears: "4 to 6 Years",
      isActive: true,
      isAddSame: false,
      address: {
        current: {
          city: "Hyderabad",
          state: "Telangana",
          country: "India",
          zipcode: "500001"
        },
        permanent: {
          city: "Warangal",
          state: "Telangana",
          country: "India",
          zipcode: "506002"
        }
      }
    },
    {
      userId: "U210",
      userName: "Sneha Kulkarni",
      userRole: "QA Engineer",
      profileDescription: "Ensures software quality through manual and automation testing.",
      profileImage: "assets/images/user5.jpeg",
      skills: ["Selenium", "Postman", "JIRA", "TestNG"],
      experienceYears: "2 to 5 Years",
      isActive: true,
      isAddSame: true,
      address: {
        current: {
          city: "Nagpur",
          state: "Maharashtra",
          country: "India",
          zipcode: "440001"
        },
        permanent: {
          city: "Nagpur",
          state: "Maharashtra",
          country: "India",
          zipcode: "440001"
        }
      }
    },
    {
      userId: "U211",
      userName: "Karan Patel",
      userRole: "Backend Developer",
      profileDescription: "Builds REST APIs using Java and Spring Boot.",
      profileImage: "assets/images/user9.jpeg",
      skills: ["Java", "Spring Boot", "Hibernate", "MySQL"],
      experienceYears: "3 to 5 Years",
      isActive: false,
      isAddSame: false,
      address: {
        current: {
          city: "Vadodara",
          state: "Gujarat",
          country: "India",
          zipcode: "390001"
        },
        permanent: {
          city: "Rajkot",
          state: "Gujarat",
          country: "India",
          zipcode: "360001"
        }
      }
    },
    {
      userId: "U212",
      userName: "Suchita Bante",
      userRole: "Frontend Developer",
      profileDescription: "Creates responsive web applications with Angular.",
      profileImage: "assets/images/SuchitaBante.jpeg",
      skills: ["Angular", "TypeScript", "HTML", "CSS"],
      experienceYears: "1 to 3 Years",
      isActive: true,
      isAddSame: false,
      address: {
        current: {
          city: "Lucknow",
          state: "Uttar Pradesh",
          country: "India",
          zipcode: "226001"
        },
        permanent: {
          city: "Kanpur",
          state: "Uttar Pradesh",
          country: "India",
          zipcode: "208001"
        }
      }
    },
    {
      userId: "U213",
      userName: "Rohan Nair",
      userRole: "Cloud Engineer",
      profileDescription: "Manages cloud infrastructure and deployments.",
      profileImage: "assets/images/user3.jpeg",
      skills: ["Azure", "Terraform", "Docker", "Linux"],
      experienceYears: "5 to 7 Years",
      isActive: true,
      isAddSame: false,
      address: {
        current: {
          city: "Bengaluru",
          state: "Karnataka",
          country: "India",
          zipcode: "560001"
        },
        permanent: {
          city: "Kochi",
          state: "Kerala",
          country: "India",
          zipcode: "682001"
        }
      }
    }
  ];
  fetchUsers(): Observable<Iuser[]> {
    return of(this.userArr)

  }
  fetchUserById(id: string): Observable<Iuser> {
    let userObj = this.userArr.find(u => u.userId === id)!
    return of(userObj)
  }
  createuser(newObj: Iuser): Observable<Ires<Iuser>> {
    this.userArr.push(newObj)
    return of({
      msg: `The User With Id ${newObj.userId} is created Successfully...!!!`,
      data: newObj
    })
  }
  onUpdateUser(UpdatedObj:Iuser):Observable <Ires<Iuser>> {
    let GETINDEX= this.userArr.findIndex(u=>u.userId===UpdatedObj.userId)
    this.userArr[GETINDEX]=UpdatedObj
    return of({
      msg: `The User With Id ${UpdatedObj.userId}is created Successfully...!!`,
      data:UpdatedObj
    })
}
removeUser(removeId:string){
  let GETINDEX= this.userArr.findIndex(u=>u.userId===removeId)
  let arr= this.userArr.splice(GETINDEX,1)
  return of({
    msg: `The User With Id ${removeId}is Removed Successfully...!!`,
    data: arr[0]
  })

}
}
