/* eslint-disable no-param-reassign */
/* eslint-disable react/no-unused-prop-types */
/* eslint-disable react/require-default-props */
/* eslint-disable react/forbid-prop-types */
/* eslint-disable react/destructuring-assignment */
import React, {
  useEffect, useCallback, useLayoutEffect,
} from 'react';
import PropTypes from 'prop-types';
import { FormBuilder as FormioFormBuilder } from 'formiojs';

const FormBuilder = React.forwardRef((props, builderRef) => {
  const {
    options = {},
    Builder = FormioFormBuilder,
    form,
  } = props;
  let element;

  const emit = (funcName) => (...args) => {
    // eslint-disable-next-line no-prototype-builtins, react/destructuring-assignment
    if (props.hasOwnProperty(funcName) && typeof (props[funcName]) === 'function') {
      // eslint-disable-next-line react/destructuring-assignment
      props[funcName](...args);
    }
  };

  const onChange = () => {
    if (props.onChange && typeof props.onChange === 'function') {
      const schema = {
        ...builderRef.current.instance.form,
      };

      Object.defineProperty(schema, 'components', {
        get() {
          return builderRef.current.instance.schema.components;
        },
      });

      props.onChange(builderRef.current.instance.form, schema);
    }
  };

  const builderEvents = [
    { name: 'saveComponent', action: emit('onSaveComponent') },
    { name: 'updateComponent', action: emit('onUpdateComponent') },
    { name: 'removeComponent', action: emit('onDeleteComponent') },
    { name: 'cancelComponent', action: emit('onUpdateComponent') },
    { name: 'editComponent', action: emit('onEditComponent') },
    { name: 'addComponent', action: onChange },
    { name: 'saveComponent', action: onChange },
    { name: 'updateComponent', action: onChange },
    { name: 'removeComponent', action: onChange },
    { name: 'deleteComponent', action: onChange },
    { name: 'pdfUploaded', action: onChange },
  ];

  const initializeBuilder = () => {
    const optionsCopy = { ...options };
    const formCopy = { ...form };

    builderRef.current = new Builder(element, formCopy, optionsCopy);

    builderRef.current.ready.then(() => {
      onChange();
      builderEvents.forEach(({ name, action }) => {
        builderRef.current.instance.off(name, action);
        builderRef.current.instance.on(name, action);
      });
    });
  };

  useEffect(() => {
    initializeBuilder();
    return () => (builderRef.current ? builderRef.current.instance.destroy(true) : null);
  }, [builderRef]);

  useEffect(() => {
    if (!builderRef.current && form) {
      initializeBuilder();
    }
  }, [form, builderRef]);

  const elementDidMount = useCallback((el) => { element = el; }, []);

  useLayoutEffect(() => {
    if (builderRef.current && form?.display) {
      builderRef.current.setDisplay(form.display);
    }
  }, [form.display]);

  useLayoutEffect(() => {
    if (builderRef.current && form?.components) {
      builderRef.current.setForm(form);
    }
  }, [form]);

  return (
    <div>
      <div ref={elementDidMount} />
    </div>
  );
});

FormBuilder.propTypes = {
  form: PropTypes.object,
  options: PropTypes.object,
  onChange: PropTypes.func,
  onSaveComponent: PropTypes.func,
  onUpdateComponent: PropTypes.func,
  onDeleteComponent: PropTypes.func,
  onCancelComponent: PropTypes.func,
  onEditComponent: PropTypes.func,
  Builder: PropTypes.any,
};

export default FormBuilder;
