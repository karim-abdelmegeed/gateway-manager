<template>
  <div class="row">
    <div class="col-12">
      <card :title="table.title">
        <div class="table-responsive">
          <button class="btn btn-sm btn-primary" @click="addItem()">
            Add
          </button>
          <table class="table table-bordered table-sm">
            <thead class="text-primary table-dark">
              <tr>
                <th>Name</th>
                <th>Serial</th>
                <th>ipv4</th>
                <th>Location</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in tableData" :key="index">
                <td>
                  <div>{{ row.name }}</div>
                </td>
                <td>
                  <div> {{ row.serial_number }}</div>
                </td>
                <td>
                  <div> {{ row.ipv4_address }}</div>
                </td>
                <td>
                  <div>{{ row.location }}</div>
                </td>
                <td>
                  <div>{{ row.status }}</div>
                </td>
                <td>
                  <div class="d-flex flex-wrap gap-2">
                    <button class="btn btn-sm btn-secondary" @click="editItem(row)">
                      Edit
                    </button>
                    <button class="btn btn-sm btn-danger" @click="deleteItem(row)">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </card>
    </div>
  </div>
</template>
<script>
import axios from "axios";
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

export default {
  mounted() {
    axios.get(`${process.env.VUE_APP_API_URL}/gateways`).then((response) => {
      this.tableData = response.data
    })
  },
  data() {
    return {
      table: {
        title: "Gateways",
      },
      tableData: []
    };
  },
  methods: {
    addItem() {
      this.$router.push("add-gateway");
    },
    editItem(gateway) {
      this.$router.push(`edit-gateway/${gateway.id}`, { params: { gateway: gateway.id } });
    },
    deleteItem(row) {
      Swal.fire({
        title: "Are you sure?",
        showCancelButton: true,
        confirmButtonText: "Confirm",
      }).then((result) => {
        if (result.isConfirmed) {
          axios.delete(`${process.env.VUE_APP_API_URL}/gateways/${row.id}`).then(() => {
            this.tableData = this.tableData.filter((data) => {
              return data.id != row.id
            })
            Swal.fire({
              title: "Deleted",
              text: "Item deleted successfuly.",
              icon: "success"
            });
          })
        }
      });
    },
  }
};
</script>
<style></style>
