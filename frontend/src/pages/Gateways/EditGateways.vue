<template>
  <card>
    <h5 slot="header" class="title">Edit Gateway</h5>
    <div class="row">
      <div class="col-md-12">
        <base-input label="name" placeholder="name" v-model="gateway.name">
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
    <base-button slot="footer" type="primary" fill @click="update()">Update</base-button>
  </card>
</template>
<script>
import axios from "axios";
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

export default {
  mounted() {
    if (this.$route.params) {
      this.gateway.id = this.$route.params.id;
      axios.get(`${process.env.VUE_APP_API_URL}/gateways/${this.gateway.id}`).then((response) => {
        this.gateway = response.data
      })
    }
  },
  data() {
    return {
      gateway: {}
    }
  },
  methods: {
    update() {
      axios.patch(`${process.env.VUE_APP_API_URL}/gateways/${this.gateway.id}`, {
        name: this.gateway.name,
        ipv4_address: this.gateway.ipv4_address,
        location: this.gateway.location,
        status: this.gateway.status
      }).then(() => {
        Swal.fire({
          title: "Updated",
          text: "Item Updated successfuly.",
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
