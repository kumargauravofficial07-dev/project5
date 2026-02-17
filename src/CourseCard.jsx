import React, { Component } from 'react';

export default class CourseCard extends Component {
  render() {
    const { data } = this.props;
    const BASEURL = import.meta.env.BASE_URL;

    return (
      <div className="course-card">
        <img src={BASEURL + data.img} alt={data.name} />

        <div className="course-content">
          <h3>{data.name}</h3>

          <p>
            Duration: <span>{data.duration}</span>
          </p>

          <p>
            Course Fee: <span>{data.price}</span>
          </p>
        </div>
      </div>
    );
  }
}