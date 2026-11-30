
import requests

def get_github_user_profile(username):
    url = f"https://api.github.com/users/{username}"

    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()

        user_data = response.json()

        if user_data.get('message') == 'Not Found':
            print("GitHub user not found!")
            return None

        required_fields = [
            'login',
            'id',
            'name',
            'public_repos',
            'followers',
            'following'
        ]

        profile = {
            key: user_data.get(key)
            for key in required_fields
        }

        return profile

    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")
        return None


def main():
    username = input("Enter GitHub username: ")

    profile = get_github_user_profile(username)

    if profile:
        print("\nGitHub User Profile:\n")
        for key, value in profile.items():
            print(f"{key}: {value}")


if __name__ == "__main__":
    main()
