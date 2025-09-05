<template>
  <card>
    <h5 slot="header" class="title">Add Gateway</h5>
    <div class="row">
      <div class="col-md-12">
        <base-input label="name" placeholder="name" v-model="gateway.name">
        </base-input>
      </div>
    </div>
    <div class="row">
      <div class="col-md-12">
        <base-input label="Serial number" placeholder="Serial number" v-model="gateway.serial_number">
        </base-input>
      </div>
    </div>
    <div class="row">
      <div class="col-md-12">
        <base-input label="IPV4 Address" v-model="gateway.ipv4_address" placeholder="IPV4 Address">
        </base-input>
      </div>
    </div>
    <div class="row">
      <div class="col-md-12">
        <base-input label="Location" v-model="gateway.location" placeholder="Location">
        </base-input>
      </div>
    </div>
    <div class="row">
      <div class="col-md-12">
        <base-input label="status" v-model="gateway.status" placeholder="Status">
        </base-input>
      </div>
    </div>
    <base-button slot="footer" type="primary" fill @click="save()">Save</base-button>
  </card>
</template>
<script>
import axios from "axios";
import Swal, { swal } from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

export default {
  data() {
    return {
      gateway: {}
    }
  },
  methods: {
    save() {
      axios.post(`${process.env.VUE_APP_API_URL}/gateways`, {
        name: this.gateway.name,
        serial_number: this.gateway.serial_number,
        ipv4_address: this.gateway.ipv4_address,
        location: this.gateway.location,
        status: this.gateway.status
      }).then(() => {
        Swal.fire({
          title: "Added",
          text: "Item Added successfuly.",
          icon: "success"
        });
        this.$router.push({ name: "gateways" })
      }).catch(e => {
        Swal.fire({
          text: e.message,
          icon: "error"
        });
      })

    }
  }
};
</script>
<style></style>
