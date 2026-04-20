class Node:

    def __init__(self,key):

        self.key=key
        self.left=None
        self.right=None
        self.height=1


def height(node):
    return node.height if node else 0


def balance(node):
    return height(node.left)-height(node.right)


def rotate_right(y):

    x=y.left
    T2=x.right

    x.right=y
    y.left=T2

    y.height=max(height(y.left),height(y.right))+1

    x.height=max(height(x.left),height(x.right))+1

    return x


def rotate_left(x):

    y=x.right
    T2=y.left

    y.left=x
    x.right=T2

    x.height=max(height(x.left),height(x.right))+1

    y.height=max(height(y.left),height(y.right))+1

    return y


def insert(root,key):

    if not root:
        return Node(key)

    if key<root.key:
        root.left=insert(root.left,key)

    else:
        root.right=insert(root.right,key)

    root.height=1+max(
        height(root.left),
        height(root.right)
    )

    b=balance(root)

    if b>1:
        return rotate_right(root)

    if b<-1:
        return rotate_left(root)

    return root

def inorder(root,result=None):

    if result is None:
        result=[]

    if root:
        inorder(root.left,result)

        result.append(root.key)

        inorder(root.right,result)

    return result