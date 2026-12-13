# Docker
Docker is a contenarization platform for developing, packing, shipping, and runing applications.
<br>
It provieds the ability to run an application in isolated environment called containers.
<br>
Make development and deployment efficient.



<hr>

### Why we need docker
**Problem** : You developed an application, and given it to the tester to test. It was working fine on your machine but throw error / not working on tester machine. There could be several reason such as OS, different versions of libraries/dependencies, external dependenciees. But it was working fine on your machine.

**Solution** : Docker 
<br>
Developer make package of all the neccessary things to run the application (dependencies, services, configuration files, libraries, etc) using docker.



<hr>

### Container
A way to package an application with all neccessary dependencies and configuration.
<br>
It can be easily shared.
<br>
Makes Deployment and Development efficient.



<hr>

### Architecture of Docker
![alt text](Assets/image.png)

#### Use Case 1 : Multiple Apps
Multiple Containers can also be run, in isolated environment. Means app1 don't know any thing about app2.
![alt text](Assets/image-1.png)

#### Use Case 2 : Same app of different version
**Approach 1**: Use two different virtual machine
<br>

**Approach 2**: Using Docker

![alt text](Assets/image-2.png)
<br>
App1 - using Node(13 version)
<br>
App2 - using Node(14 version)


#### Docker Vs Virtual Machines
| Docker Containers | VMs |
|---|---|
| Low impact on OS, very fast, low disk space usage | High impact on OS, slower, high disk space usage |
| Sharing, re-building and distribution is easy | Sharing, re-building and is challenging |
| Encapsulate apps instead of whole machine | Encapsulate whole machine |


<hr>

### Flow and Components of Docker
![alt text](Assets/image-3.png)


#### Dockerfile
 A Dockerfile is a text file containing instructions that tells the docker how to build a Docker image.


#### Docker Image
A Docker image is a read-only package containing everything needed to create and run a container.


#### Docker Registry
A Docker Registry is a central repository for storing and distributing Docker Images.
<br>
Developer (Dockerfile) -> Image -> Docker Hub OR Private Repository -> Tester


#### Docker Hub
Docker Hub is a cloud-based registry where Docker images are stored, shared, and downloaded.



<hr>

### Creating Docker File
- First we need the base : in our case its (node.js) `FROM <base>:<baseVersion>(optional)`
- Create Working directory in Container (currently empty container) `WORKDIR /myapp`
- Copy the file to the container WorkDir to use `COPY <Source : File/Folders> <Destination>
- Run the commands `RUN <commands>`
    - RUN commands will be used while creating the image (docker image)
- Expose is used to specify the port need to run the iamge on
- CMD : array of command word, to run the command after the image is start (running)
    - `CMD ["command:part1", "command:part2"]`
```DockerFile
FROM node:20
WORKDIR /myapp
COPY . .
RUN npm install
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

**Create and Run Docker Image**
<br>
```bash
# Create Image
docker build /path/to/Dockerfile

# Run Image
docker run <Image-ID>
```

**Need to change something to use the vite on local from docker container**
```json
// In package.json
{
    ...,
    "scripts": {
    "dev": "vite --host"
    }
}
```

**Note**: When you are running the application on browser on local machine then you can easily access the project with its port. But when application is running in container then its isolated environment, to access the project on browser you need port forwarding.


<hr>

### Running Docker in Detach Mode
**Detach Mode** : When we run image as container on terminal, our terminal got stuck and we are not able to perform any operation on it and need to user another terminal or stop it. That is running in foreground.

detach mode docker run : `docker run -d -p 3000:3000 testapp:v3`


<hr>

### Image management
- We can give tag to our image to use in place of <image-id>, using `-t <name:version>`
- We can remoe image using `rmi <image-id>`
- IF we create image of same content with different tags. Image ID is still same untill content is different


<hr>

### Multiple Version Image Running
- Version 1 : `docker run -d --rm -p 3001:3000 webapp:v1`
- Version 2 : `docker run -d --rm -p 3002:3000 webapp:v2`


<hr>

### Pre-Defined Docker Images
Image avaialble on docker hub, which can be downloaded and used without creating a image from scratch.

<hr>

### Interative Mode (Container)
If we have a python program (takes user input): and we build docker iamge of that
```Dockerfile
FROM python
WORKDIR /myapp
COPY ./myapp.py .
COPY ./server.txt .
CMD ["python","myapp.py"]
```

to run this in interactive mode, such that we can provide the input to the program when run the docker image.
<br>
Command : `docker run -it image-id`, -it : interactive terminal


<hr>

### DOcker Login
- Connect terminal to docker hub
- `docker login`
- `docker login -u <username>`
- enter username and password


<hr>

### Sharing Docker Image
- Create Dockerfile 
- Create Image 
- Upload / push iamge to <b>Docker Hub</b> or <b>Private Registry</b>
- Create Repository (Docker Hub) 
- Create image with same name as repo : `<dockerUsername>/<reponame>`
- Push the image to docker hub


<hr>

### Docker Volumes
A docker volumne is a way to store data permanently outside the docker, so that your data is not lost when the container is stopped, deleted or recreated. 

**note** : These data are accessible across containers

**Use Case** : You have a program that create a file and store some data to it, but when you run the image in docker a file is created and removed as soon as the container is stopped, to prevent this we will be using docker volumnes that store the file locally.

`docker run -d -it --rm -v myvolume:/myapp demoapp:v1`

![alt text](Assets/dockerVolumne.png)


<hr>

### Bind Mount
Bind Mount is a way to connect a file or directory from your local machine to a container so that both can access the same file

**Use Case** : You have create a docker image of your code, in development phase you are making change to the code, so you won't be creating image after every change. You bind mount your project directory with directory in container and at last you can create a final image of your project.

`docker run -v D:\College Study Folder\Docker\DemoProject\testapp:/myapp --rm myimage`

**note** : This will not create a docker volume, this just mount your local directory/file



<hr>

### Docker Volume Vs Bind Mount
#### Use Docker volumes when:
- Running databases like MySQL, PostgreSQL or MongoDB.
- Persisting application data.
- You want Docker to manage storage.
- You don't care about the exact host location.

#### Use bind mounts when:
- Developing applications locally.
- You want code changes on your host to reflect immediately inside the container.
- You want to share configuration files with containers.


<hr>

### Communication from/To Container
#### 1. Docker Container to External API
A Docker container can communicate with external APIs (such as GitHub REST API) without any special port mapping or port exposure.

Docker containers generally have outbound network access by default.

However, external systems cannot automatically access a service running inside your container. For example, if you run a Flask application inside Docker on port 5000, you need to publish the port:

`docker run -d -p 5000:5000 my_api:v1`


#### 2. Docker Container to Local DB
When you want your Docker Container to communicate with a DB on your locaal machine, you need to change the DB hostname.

`localhost` inside a container means the container itself. It will target the services running inside that Docker container, not your local machine.

To access a service running on the Host Machine from inside a Docker container, change: `localhost` to `host.docker.internal`

Example : 
```py
connection = mysql.connector.connect(
    host="host.docker.internal",
    port=3306,
    user="root",
    password="your_password",
    database="demo"
)
```


#### 3. Docker Container to Docker Container
To access the service running in another container, user the ip|Address of that container in place of localhost.

1. Run MySQL : `docker run -d --name mysqldb --env MYSQL_ROOT_PASSWORD="password" --env MYSQL_DATABASE="demoDb" mysql`

2. Get the Container IP : `docker inspect mysqldb`

3. Change the host from `localhost` to `<ip-of-container>` 


<hr>


### Docker Network
Issue with docker to docker communication, we need to run the docker image and want ip address of the another docker container and then use that ip address in another docker container.

To fix this issue we will be using docker network.

Create a network and run both the docker container in same network. And use the container name in place of `localhost`

Followings are the Steps:

1. Create Network : `docker network create my-net`
2. Run MySQL : `docker run -d --name mysqldb --network my-net --env MYSQL_ROOT_PASSWORD="password" --env MYSQL_DATABASE="demoDb" mysql`
3. Change Localhost to container name
    ```js
        const db = mysql.createConnection({
            host: 'mysqldb',  
            user: 'root',
            password: 'password',
            database: 'demoDb',
            ssl: false,
            allowPublicKeyRetrieval: true
        });
    ```
4. Build Image of Application : `docker build -t demoapp .`
5. Run the Application : `docker run -it --rm --network my-net demoapp`


<br>


### Docker Compose
It is a configuration file based on YAML, used to manage multiple containers running on same machine.

filename : `docker-compose.yml` OR `docker-compose.yaml`

[Reference File - Single Container](/DemoProject/apiDemo/docker-compose.yml)

To Start the container using docker compose file in the same location file is present: 
- Normally : `docker-compose up`
- Detach mode : `docker-compose up -d`
- Iteractive Terminal : `docker-compose up -it`

To Stop the container : `docker-compose down`

No need to use `--rm`, when docker compose is down it will stop and remove the container


<br>


### Docker Compose with Multiple Container
[Referene File - Multiple Container](DemoProject\dbDemo\docker-compose.yml)
 
To Build image with tag name : 
```yml
myapp:
    build : ./
    image : demodb:v4
```

As our Container is depended on mysql
```yml
myapp:
    build : ./
    image : demodb:v4
    depends_on : mysqldb   # container name
```

This will fail because it will run as soon as mysql is run, but we need to wait till it is ready for connection, then only our app will be able to send connection to mysql db
```yml
mysqldb:
    ...
    container_name: "mysqldb"
    healthcheck:
        test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
        timeout: 30s
        retries: 5

myapp:
    ...
    depends_on: 
        mysqldb:
            condition: service_healthy
```

This will run the `myapp` only when the healthcheck for mysql is successfull

But as our program needs interaction, we will make myapp interactive
```yml
myapp:
    ...
    stdin_open: true
    tty: true
```

Instead of running all the container once, you can run each container one by one
`docker-compose run <service-name>` <br>
`docker-compose run mysqldb -d` and `docker-compose run myapp`

When we just run the `myapp` : `docker compose run myapp` then it will still run the `mysqldb` as `myapp` is depended on `mysqldb`, hence we do not need to run both `mysqldb` and `myapp` one by one
<br>


### Docker Compose with Network
When you create docker composer and include multiple services, docker compose create a network and all the services in a docker compose file are part of that docker network

Creating Own Docker Network : 
```yml
services:
    service1:
        networks:
            - network1
            - network2
    service2:
        networks:
            - network1
networks: 
    my-network:
```

When Docker Compose is down, network is not removed. To remove the network use `docker compose down -v`


<br>


### Docker Compose with Volume and Bind Mount
With Volume : 
`docker volume create myvolume`
```yml
services: 
    service1:
        ...
        volumes:
            - myvolume:/myapp
volumes:   
    myvolume:
```

With Bind Mount
```yml
services: 
    service1:
        ...
        volumes:
            - ./:/myapp
```

<br>


### Docker Compose with Port
```yml
services: 
    service1:
        ...
        ports:
            # - <host-port>:<contianer-port>
            - 3000:5173
```


<br>


## Docker Commands
1) Build Image : `docker build /path/to/Dockerfile` <b>OR</b> `docker build -f /path/to/Dockerfile /path/to/`
2) Show Images : `docker image ls`
3) Show Running Containers (Process State) : `docker ps`
4) Stop Container : `docker stop <container-name-ps>`
5) Build Image with tag : `docker build -t <tagname> /path/to/Dockerfile`docdoododod
6) Start Container (Run Docker Image) : `docker run <image-id>` or `docker run <tag-name>`
7) Start Container with Port Forwarding : `docker run -p <local-port>:<container-port> <image-id>`
8) Run in Detach Mode : `docker run -d <image-id>` or `docker run -d -p <local-port>:<container-port> <image-id>`
9) Docker Image Running History : `docker ps -a`
10) Remove Image history : `docker rm <image-name> <image-name2>` or `docker rm <container-id>` 
11) Remove Image History force : `docker rm -f <container-id1> <container-id2>`
12) List Container ID in history  : `docker ps -aq`
13) Remove all container using nested docker command : `docker rm -f $(docker ps -aq)`
14) Run Image and delete from History after stop : `docker run --rm <image-id>` or `docker run -d --rm <image-id>` or `docker run -d --rm -p <local-port>:<container-port> <image-id>`
15) Custom Container Name (before port) : `docker run -d --rm --name "<customName>" -p 3002:5173 <repository:tag>`
16) Image History : `docker images -a`
17) Image History (only image-id) : `docker images -aq`
19) Remove Image (multiple) : `docker rmi <image-id1> <image-id2> <repository:tag1>` <br>
**note** : `rm` to remove container <b>AND</b> `rmi` to remove image
20) Pull Image from Docker Hub : `docker pull <image:version>` if version is not provided, by default latest version of image is pulled
21) Run Container with Interactive mode : `docker run -it image-id`
22) Push Image to Docker hub : `docker push <username>/<reponame>:tagname`
23) Rename image (locally) : `docker tag <oldimagename:version> <newimagename:version>`
24) Run docker with volumne : `docker run -it -v <volumen-name>:</workdir-path> <iamge-id>`
25) Create docker volume : `docker volume create <volumen-name>`
26) Inspect docker volume : `docker volume inspect <volumne-name>`
27) Bind Mount : `docker run -v <absolute-path-director or fiel>:<path-in-container> <image-id>`
28) Logs of Container : `docker logs <container-id> OR <container-name>`
29) Create Netwrok : `docker network <network-name>`
30) Run Image in network : `docker run --name <container-name> --network <network-name> <image-name/id>`
31) Use Container runnign using detach : `docker attach <container-name>`
32) Run Container (compose file) : `docker compose up`
33) Stop and Remove Containers (compose file) : `docker compose down`
34) Stop and Remove Containers (compose file) and remove network : `docker compose down -v`
35) Run Container with new build (compose file) : `docker compose up --build`

**note** : order of -d, -it, --rm, etc does not matter
