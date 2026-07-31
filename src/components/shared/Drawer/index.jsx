import React, { useState } from 'react';
import { Button, Drawer } from 'antd';
const CustomDrawer = ({ onClose, open, children, title, size, ...rest }) => {

    return (
        <>

            <Drawer
                title={title}
                size={size}
                closable={{ 'aria-label': 'Close Button' }}
                onClose={onClose}
                open={open}
                {...rest}
            >
                {children}
            </Drawer>
        </>
    );
};
export default CustomDrawer;