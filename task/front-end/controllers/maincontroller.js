let app = angular.module('taskapp', ['ngRoute']);
app.config(["$routeProvider", function ($routeProvider) {
    $routeProvider.
        when("/login", {
            templateUrl: '/Front-end/login.html',
            controller: 'firstcontroller'

        }).
        when("/register", {
            templateUrl: '/Front-end/register.html',
            controller: 'registercnt'
        }).
        when("/home", {
            templateUrl: '/Front-end/home.html',
            controller: 'firstcontroller'
        }).
        when("/logout", {
            templateUrl: '/Front-end/login.html',
            controller: 'firstcontroller'
        }).
        when("/chkpass", {
            templateUrl: '/Front-end/changepassword.html',
            controller: 'firstcontroller'
        }).
        when("/profile", {
            templateUrl: '/Front-end/profile.html',
            controller: 'firstcontroller'
        }).
        otherwise({
            redirectTo: "/Front-end/home.html"
        })
}])
// app.service("idservice", function ($http) {
//     this.getid = function () {
//         return $http.get('http://localhost:5000/users')
//     }
// })

app.controller('registercnt', function ($scope, $http) {
    $scope.isavail = false
    $scope.adduser = function (name, email, contact, address, pass, cnfpass) {
        $scope.password = pass,
            $scope.cnpas = cnfpass
        $scope.userlist.forEach(ele => {
            if (ele.email === email) {
                $scope.isavail = true;
            }
        });
        if (pass === cnfpass) {
            if ($scope.isavail == true) {
                alert(" User Already Exists....")
                window.location.href = '#!login'
            } else {

                var data = {
                    name: name,
                    email: email,
                    contact: contact,
                    address: address,
                    password: pass,
                    cnfpassword: cnfpass
                    //  date: $scope.selectDate
                }
                $http.post('http://localhost:5000/users', JSON.stringify(data)).then(function (response) {
                    if (response.data)
                        alert("Registered Successfully!");
                    window.location.href = '#!login'
                    if (response.data.includes(null))
                        alert("please enetr the dtails")

                });

            }

        } else {
            alert("Password and Conferm Password Must Be same...!")

            window.location.href = '#!register'
        }

    }
})
app.controller('firstcontroller', function ($scope, $http) {
    $scope.tempsession = false;
    $scope.tblsh = false;
    $scope.title = null;
    $scope.desc = null;
    $scope.remark = null;
    $scope.edclick = true;
    $scope.alltask = [];
    gettask();
    function gettask() {
        let ud = window.localStorage.getItem('ud')
        $http.get("http://localhost:5000/tasks")
            .then(function (response) {
                $scope.alltask = response.data.filter(dt => dt.userid === ud)
                // $scope.alltask = response.data;
                if ($scope.alltask.length <= 0) {
                    $scope.tblsh == true;
                }
            });
    }
    $scope.upid = null;
    console.log($scope.upid)
    $scope.upbtn = false;
    $scope.updtetask = function (upid, ttl, desc, rmark) {
        $scope.title = ttl;
        $scope.desc = desc;
        $scope.remark = rmark
        $scope.upid = upid;
        $scope.upbtn = true;
    }
    $scope.updata = function (title, desc, remark) {
        var updata = {
            title: title,
            description: desc,
            remark: remark,
        }
        console.log($scope.upid)
        $http.put('http://localhost:5000/tasks/' + $scope.upid, JSON.stringify(updata)).then(function (response) {
            if (response.data)
                alert(" Data updated Successfully!");
            window.location.href = '#!home'
        });

    }
    $scope.postdata = function (title, desc, remark) {
        let usercheck = window.localStorage.getItem('ud')
        console.log(usercheck)
        if (title == null || desc == null || remark == null || usercheck == null) {
            alert("All Fields Are REquired Or Login First")
        } else {
            let date = new Date();
            console.log(date)
            var data = {
                title: title,
                description: desc,
                remark: remark,
                userid: $scope.getlogid,
                cdate: date
            };

            $http.post('http://localhost:5000/tasks', JSON.stringify(data)).then(function (response) {
                if (response.data)
                    alert(" Data Submitted Successfully!");
                window.location.href = '#!home'
            });
        }


    };

    $scope.deletedata = function (id) {
        var input = [];
        input.alltask = id
        $scope.id = id
        $http.delete('http://localhost:5000/tasks/' + id, input).then(function (response) {
            if (response.data)
                alert("DATA Delete..")
            window.location.href = '#!home'
        });


    };
    getallusers();
    function getallusers() {
        $http.get('http://localhost:5000/users').then(function (res) {
            $scope.userlist = res.data;
            //console.log(userlist)
        })
    }
    $scope.preditclicked = false;
    $scope.predit = function (name, email, contact, address) {
        $scope.preditclicked = true,
            $scope.predtname = name,
            $scope.predtemail = email,
            $scope.predtcontact = contact,
            $scope.predtaddress = address

    }
    $scope.getlogid = window.localStorage.getItem('ud');
    console.log($scope.getlogid)
    $scope.updateprofile = function (edname, email, contact, address) {
        //  console.log(name)
        var prdata = {
            name: edname,
            email: email,
            contact: contact,
            address: address
        }
        console.log(prdata)
        $http.put('http://localhost:5000/users/' + $scope.getlogid, JSON.stringify(prdata)).then(function (response) {
            if (response.data) {
                window.location.href = '#!profile'
                alert("Profile Updated Succesfully Updated");
            }
            else {
                alert(response.statustext)
            }

        });
    }
    $scope.getuser =
        function () {
            $scope.crid = window.localStorage.getItem('ud');
            let uid = $scope.crid
            console.log(uid)
            //- console.log(uid);
            if (uid !== '') {
                $http.get('http://localhost:5000/users/' + uid).then(function (res) {
                    $scope.prodata = res.data;
                    console.log($scope.prodata)
                    // console.log($scope.prodata.name)
                    $scope.pname = $scope.prodata.name;
                    $scope.pemail = $scope.prodata.email;
                    $scope.pcont = $scope.prodata.contact;
                    $scope.paddress = $scope.prodata.address;
                    $scope.prid = uid;
                    console.log($scope.prid)
                    window.location.href = '#!profile'
                })
            } else {
                alert("Please Login First...")
                window.location.href = '#!login'
            }
        }
    $scope.userpass;
    $scope.loginvalid = function (uemail, pass) {
        $scope.passv = $scope.userlist.filter(x => x.email == uemail)
        //console.log($scope.passw)
        $scope.passv.forEach(ele => {
            if (ele.password == pass && ele.email == uemail) {
                $scope.loginvalid = true;
                $scope.profiledata = ele;
                //console.log($scope.profiledata)
                $scope.uname = ele.name
                $scope.userid = ele._id;
                console.log($scope.userid)
                tempsession = true;

            }
        })

        if ($scope.loginvalid == true) {
            window.location.href = '#!home';
            window.localStorage.setItem('ud', $scope.userid)
            window.localStorage.setItem('logornot', $scope.loginvalid)
        } else {
            alert("Please Enter Valid Details...")
        }

    }

    $scope.logout = function () {
        window.localStorage.removeItem('ud')
        window.localStorage.removeItem('logornot')
    }
});


