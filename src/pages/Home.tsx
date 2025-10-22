import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Avatar,
  Button,
} from '@heroui/react';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {decrement, increment} from '../redux/features/counter/counterSlice';
import {useState} from 'react';

const Home = () => {
  const [isFollowed, setIsFollowed] = useState(false);
  const value = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  const handleIncrement = () => {
    return dispatch(increment());
  };

  const handleDecrement = () => dispatch(decrement());

  return (
    <Card className="max-w-[340px]">
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          <Avatar
            isBordered
            radius="full"
            size="md"
            src="https://heroui.com/avatars/avatar-1.png"
          />
          <div className="flex flex-col gap-1 items-start justify-center">
            <h4 className="text-small font-semibold leading-none text-default-600">
              Zoey Lang
            </h4>
            <h5 className="text-small tracking-tight text-default-400">
              @zoeylang
            </h5>
          </div>
        </div>
        <Button radius="full" size="sm">
          {value}
        </Button>
        <Button
          className={
            isFollowed
              ? 'bg-transparent text-foreground border-default-200'
              : ''
          }
          color="primary"
          radius="full"
          size="sm"
          variant={isFollowed ? 'bordered' : 'solid'}
          onPress={() => setIsFollowed(!isFollowed)}>
          {isFollowed ? 'Unfollow' : 'Follow'}
        </Button>
      </CardHeader>
      <CardBody className="px-3 py-0 text-small text-default-400">
        <p>
          Frontend developer and UI/UX enthusiast. Join me on this coding
          adventure!
        </p>
        <span className="pt-2">
          #FrontendWithZoey
          <span aria-label="computer" className="py-2" role="img">
            💻
          </span>
        </span>
      </CardBody>
      <CardFooter className="gap-3">
        <div className="flex gap-1">
          <p className="font-semibold text-default-400 text-small">4</p>
          <p className=" text-default-400 text-small">Following</p>
        </div>
        <div className="flex gap-1">
          <p className="font-semibold text-default-400 text-small">97.1K</p>
          <p className="text-default-400 text-small">Followers</p>
        </div>
      </CardFooter>

      <CardFooter className="gap-3">
        <Button onPress={handleIncrement} variant="bordered" color="primary">
          Add
        </Button>
        <Button
          onPress={handleDecrement}
          variant="bordered"
          color={value === 0 ? 'danger' : 'primary'}
          disabled={value === 0}>
          {value === 0 ? 'Disabled' : 'Remove'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Home;
