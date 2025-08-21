import React from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} className="fixed inset-0 z-40 overflow-hidden">
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        aria-hidden="true"
        onClick={onClose}
      />
      <Transition.Child
        className="absolute inset-y-0 right-0 flex max-w-full"
        enter="transform transition ease-in-out duration-300 sm:duration-500"
        enterFrom="translate-x-full"
        enterTo="translate-x-0"
        leave="transform transition ease-in-out duration-300 sm:duration-500"
        leaveFrom="translate-x-0"
        leaveTo="translate-x-full"
      >
        <div
          className="w-screen max-w-md bg-white shadow-xl focus:outline-none"
          aria-modal="true"
          role="dialog"
          aria-labelledby="drawer-headline"
        >
          {children}
        </div>
      </Transition.Child>
    </Transition>
  );
};

export default Drawer;
