<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="py-0">
                <v-row align="center" justify="space-between">
                  <v-col md="1" sm="1" cols="12">
                    <v-select
                      v-model="lstCompany"
                      :items="itemCompany"
                      item-text="TEXT"
                      item-value="PK"
                      :label="$t('company')"
                      persistent-hint
                      single-line
                    ></v-select>
                  </v-col>
                  <v-col md="1" sm="1" cols="12">
                    <v-menu
                      ref="startMenu2"
                      v-model="startMenu2"
                      :close-on-content-click="false"
                      :nudge-right="40"
                      :return-value.sync="inputFromDate"
                      transition="scale-transition"
                      min-width="290px"
                      offset-y
                    >
                      <template v-slot:activator="{ on }">
                        <v-text-field
                          v-model="inputFromDate"
                          class="mt-3"
                          :label="$t('so from date')"
                          dense
                          readonly
                          outlined
                          hide-details
                          v-on="on"
                        ></v-text-field>
                      </template>
                      <v-date-picker
                        v-model="inputFromDate"
                        no-title
                        scrollable
                      >
                        <v-spacer></v-spacer>
                        <v-btn
                          text
                          color="primary"
                          @click="startMenu2 = false"
                          >{{ $t("cancel") }}</v-btn
                        >
                        <v-btn
                          text
                          color="primary"
                          @click="$refs.startMenu2.save(inputFromDate)"
                          >{{ $t("ok") }}
                        </v-btn>
                      </v-date-picker>
                    </v-menu>
                  </v-col>
                  <v-col md="1" sm="1" cols="12">
                    <v-menu
                      ref="startMenu3"
                      v-model="startMenu3"
                      :close-on-content-click="false"
                      :nudge-right="40"
                      :return-value.sync="inputToDate"
                      transition="scale-transition"
                      min-width="290px"
                      offset-y
                    >
                      <template v-slot:activator="{ on }">
                        <v-text-field
                          v-model="inputToDate"
                          class="mt-3"
                          :label="$t('so to date')"
                          dense
                          readonly
                          outlined
                          hide-details
                          v-on="on"
                        ></v-text-field>
                      </template>
                      <v-date-picker v-model="inputToDate" no-title scrollable>
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="startMenu3 = false"
                          >{{ $t("cancel") }}
                        </v-btn>
                        <v-btn
                          text
                          color="primary"
                          @click="$refs.startMenu3.save(inputToDate)"
                          >{{ $t("ok") }}</v-btn
                        >
                      </v-date-picker>
                    </v-menu>
                  </v-col>

                  <v-col md="2" sm="2" cols="12">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      outlined
                      :label="$t('search no', _dictformid)"
                      v-model="search_no"
                    ></v-text-field>
                  </v-col>

                  <v-col md="2" sm="2" cols="12">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      outlined
                      :label="$t('partner ', _dictformid)"
                      v-model="partner"
                    ></v-text-field>
                  </v-col>

                  <v-col md="1" sm="1" cols="12">
                    <v-checkbox
                      dense
                      hide-details
                      class="mt-0"
                      :color="currentTheme"
                      :label="$t('user', _dictformid)"
                      v-model="activeStatus"
                    ></v-checkbox>
                  </v-col>

                  <v-col md="3" sm="3" cols="12" class="text-right">
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="searchApprove"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                    <v-btn @click="onApprove">
                      {{ $t("approve") }}
                    </v-btn>
                    <v-dialog v-model="dialog" max-width="1500">
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn
                          small
                          :disabled="isProcessing"
                          v-bind="attrs"
                          v-on="currentSelectedRowKeys == 0 ? '' : on"
                          @click.native="OnShowDetail_Approve"
                          >{{ $t("view detail") }}
                        </v-btn>
                      </template>
                      <v-card outlined tile v-resize="onResize">
                        <v-card-title class="headline grey lighten-2"
                          >{{ $t("sale_order_detail") }}
                        </v-card-title>
                        <v-container fluid class="pt-0">
                          <salteOrder ref="dialogTest"> </salteOrder>
                        </v-container>
                      </v-card>
                    </v-dialog>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Data Table -->
        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DxDataGrid
                column-resizing-mode="widget"
                :allow-column-resizing="true"
                :data-source="dataListApprove"
                :height="heightGridApprove"
                :row-alternation-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                @selection-changed="onSelectionChanged_A"
              >
                <DxEditing :allow-updating="true" mode="cell" />
                <DxPaging :enabled="false" />
                <DxSelection mode="multiple" />
                <DxFilterRow :visible="true" />

                <DxColumn
                  data-field="STATUS"
                  :allow-editing="false"
                  :caption="$t('status', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="SLIP_NO"
                  :allow-editing="false"
                  :caption="$t('slip no', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="ORDER_DT"
                  :allow-editing="false"
                  :caption="$t('order dt', this._dictformid)"
                  data-type="date"
                ></DxColumn>
                <DxColumn
                  data-field="ITEM_CODE"
                  :allow-editing="false"
                  :caption="$t('style code', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="ITEM_NAME"
                  :allow-editing="false"
                  :caption="$t('style name', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="TOTAL_ORD_QTY"
                  :allow-editing="false"
                  :caption="$t('ord qty', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="PARTNER_NAME"
                  :allow-editing="false"
                  :caption="$t('partner name', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="DESCRIPTION"
                  :allow-editing="false"
                  :caption="$t('remark', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="APPROVED_BY"
                  :allow-editing="false"
                  :caption="$t('approve', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="CANCEL_BY"
                  :allow-editing="false"
                  :caption="$t('cancel', this._dictformid)"
                ></DxColumn>

                <DxEditing :allow-updating="true" mode="cell" />
                <!-- <DxScrolling mode="virtual" row-rendering-mode="virtual" /> -->
              </DxDataGrid>
            </v-card>
          </v-col>
        </v-row>

        <!-- Cancel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="py-0">
                <v-row align="center" justify="space-between">
                  <v-col md="1" sm="1" cols="12">
                    <v-select
                      v-model="lstCompany2"
                      :items="itemCompany"
                      item-text="TEXT"
                      item-value="PK"
                      :label="$t('company', _dictformid)"
                      persistent-hint
                      single-line
                    ></v-select>
                  </v-col>
                  <v-col md="1" sm="1" cols="12">
                    <v-menu
                      ref="startMenu4"
                      v-model="startMenu4"
                      :close-on-content-click="false"
                      :nudge-right="40"
                      :return-value.sync="inputFromDate4"
                      transition="scale-transition"
                      min-width="290px"
                      offset-y
                    >
                      <template v-slot:activator="{ on }">
                        <v-text-field
                          v-model="inputFromDate4"
                          class="mt-3"
                          :label="$t('so from date', _dictformid)"
                          dense
                          readonly
                          outlined
                          hide-details
                          v-on="on"
                        ></v-text-field>
                      </template>
                      <v-date-picker
                        v-model="inputFromDate4"
                        no-title
                        scrollable
                      >
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="startMenu4 = false"
                          >{{ $t("cancel") }}
                        </v-btn>
                        <v-btn
                          text
                          color="primary"
                          @click="$refs.startMenu4.save(inputFromDate4)"
                          >{{ $t("ok") }}
                        </v-btn>
                      </v-date-picker>
                    </v-menu>
                  </v-col>
                  <v-col md="1" sm="1" cols="12">
                    <v-menu
                      ref="startMenu5"
                      v-model="startMenu5"
                      :close-on-content-click="false"
                      :nudge-right="40"
                      :return-value.sync="inputToDate5"
                      transition="scale-transition"
                      min-width="290px"
                      offset-y
                    >
                      <template v-slot:activator="{ on }">
                        <v-text-field
                          v-model="inputToDate5"
                          class="mt-3"
                          :label="$t('so to date', _dictformid)"
                          dense
                          readonly
                          outlined
                          hide-details
                          v-on="on"
                        ></v-text-field>
                      </template>
                      <v-date-picker v-model="inputToDate5" no-title scrollable>
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="startMenu5 = false"
                          >{{ $t("cancel") }}
                        </v-btn>
                        <v-btn
                          text
                          color="primary"
                          @click="$refs.startMenu5.save(inputToDate5)"
                          >{{ $t("ok") }}</v-btn
                        >
                      </v-date-picker>
                    </v-menu>
                  </v-col>

                  <v-col md="2" sm="2" cols="12">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      outlined
                      :label="$t('search no', _dictformid)"
                      v-model="search_no2"
                    ></v-text-field>
                  </v-col>

                  <v-col md="2" sm="2" cols="12">
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      outlined
                      :label="$t('partner ', _dictformid)"
                      v-model="partner2"
                    ></v-text-field>
                  </v-col>

                  <v-col md="1" sm="1" cols="12">
                    <v-checkbox
                      dense
                      hide-details
                      class="mt-0"
                      :color="currentTheme"
                      :label="$t('user', _dictformid)"
                      v-model="activeStatus2"
                    ></v-checkbox>
                  </v-col>

                  <v-col md="3" sm="3" cols="12" class="text-right">
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="searchCancel"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                    <v-btn @click="OnCancel">{{ $t("cancel") }} </v-btn>
                    <v-dialog v-model="dialog_c" max-width="1500">
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn
                          small
                          :disabled="isProcessing"
                          v-bind="attrs"
                          v-on="currentSelectedRowKeys_cancel == 0 ? '' : on"
                          @click.native="OnShowDetail_Cancel"
                          >{{ $t("view detail") }}
                        </v-btn>
                      </template>
                      <v-card outlined tile v-resize="onResize">
                        <v-card-title class="headline grey lighten-2"
                          >{{ $t("cancel") }}
                        </v-card-title>
                        <v-container fluid class="pt-0">
                          <salteOrder ref="dialogTest_c"> </salteOrder>
                        </v-container>
                      </v-card>
                    </v-dialog>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>

        <!-- Data Table -->
        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DxDataGrid
                column-resizing-mode="widget"
                :allow-column-resizing="true"
                :data-source="dataListCancel"
                :height="heightGridCancel"
                :row-alternation-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :hover-state-enabled="true"
                @selection-changed="onSelectionChanged_C"
              >
                <DxEditing :allow-updating="true" mode="cell" />
                <DxPaging :enabled="false" />
                <DxSelection mode="multiple" />
                <DxFilterRow :visible="true" />

                <DxColumn
                  data-field="STATUS"
                  :allow-editing="false"
                  :caption="$t('status', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="SLIP_NO"
                  :allow-editing="false"
                  :caption="$t('slip no', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="ORDER_DT"
                  :allow-editing="false"
                  :caption="$t('order dt', this._dictformid)"
                  data-type="date"
                ></DxColumn>
                <DxColumn
                  data-field="ITEM_CODE"
                  :allow-editing="false"
                  :caption="$t('style code', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="ITEM_NAME"
                  :allow-editing="false"
                  :caption="$t('style name', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="TOTAL_ORD_QTY"
                  :allow-editing="false"
                  :caption="$t('ord qty', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="PARTNER_NAME"
                  :allow-editing="false"
                  :caption="$t('partner name', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="DESCRIPTION"
                  :allow-editing="false"
                  :caption="$t('remark', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="APPROVED_BY"
                  :allow-editing="false"
                  :caption="$t('approve', this._dictformid)"
                ></DxColumn>
                <DxColumn
                  data-field="CANCEL_BY"
                  :allow-editing="false"
                  :caption="$t('cancel', this._dictformid)"
                ></DxColumn>
              </DxDataGrid>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import salteOrder from "@/pages/20/10/2010020";
import { DxSelectBox } from "devextreme-vue";
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxSelection,
  DxFilterRow
} from "devextreme-vue/data-grid";

var selectedRow = [];
var selectedRowCancel = [];
export default {
  layout: "default",
  middleware: "user",

  components: {
    DxSelectBox,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxSelection,
    DxFilterRow,
    salteOrder
  },

  data: () => ({
    allMode: "allPages",
    checkBoxesMode: "onClick",
    activeStatus: true,

    inputFromDate: "",
    inputToDate: "",
    lstCompany: "",
    lstCompany2: "",
    startMenu2: false,
    startMenu3: false,
    itemCompany: [],

    startMenu4: false,
    inputFromDate4: "",
    startMenu5: false,
    inputToDate5: "",
    dataListApprove: [],
    dataListCancel: [],
    search_no: "",
    partner: "",

    search_no2: "",
    partner2: "",
    activeStatus2: true,

    resultList: [],
    dialog: false,
    testDialog: "",
    approve_PK: "",
    cancel_PK: "",
    currentSelectedRowKeys: [],
    currentSelectedRowKeys_cancel: [],
    dialog_c: false,    
  }),

  mounted() {
    this.getCompany([this.user.PK]);
    (this.inputFromDate = this.CurrentDate()),
      (this.inputToDate = this.CurrentDate()),
      (this.inputFromDate4 = this.CurrentDate()),
      (this.inputToDate5 = this.CurrentDate());
  },

  filters: {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridApprove() {
      return this.windowHeight * 0.3;
    },
    heightGridCancel() {
      return this.windowHeight * 0.37;
    },
    limitHeight() {
      return this.windowHeight - 220;
    }
  },

  methods: {
    getCompany(paramsData) {
      this.isProcessing = true;

      this.$axios
        .$post("dso/callproc", {
          proc: "sys_sel_list_company",
          para: [this.user.PK]
        })
        .then(res => {
          if (res.data && res.data.length) {
            this.itemCompany = res.data;
          } else {
            this.itemCompany = [];
          }
        })
        .catch(e => {
          this.showNotification(
            "danger",
            this.$t("error_occurs"),
            e.message
          );
        })
        .then(() => {
          this.isProcessing = false;
        });
    },

    getData(paramsData) {
      this.isProcessing = true;
      this.$axios
        .$post("dso/callproc", { proc: "LG_SEL_2010030_1", para: paramsData })
        .then(res => {
          if (res.data && res.data.length) {
            this.dataListApprove = res.data;
          } else {
            this.dataListApprove = [];
          }
        })
        .catch(e => {
          this.showNotification(
            "danger",
            this.$t("error_occurs"),
            e.message
          );
        })
        .then(() => {
          this.isProcessing = false;
        });
    },

    searchApprove() {
      let htype = "1";
      this.getDataGridApprove([
        htype,
        this.lstCompany ? this.lstCompany : "",
        this.inputFromDate ? this.inputFromDate.split("-").join("") : "",
        this.inputToDate ? this.inputToDate.split("-").join("") : "",
        this.search_no ? this.search_no : "",
        this.partner ? this.partner : "",
        this.user.THR_ABEMP_PK,
        this.activeStatus ? "Y" : "N"
      ]);
    },

    searchCancel() {
      let htype = "2";
      this.getDataCancel([
        htype,
        this.lstCompany2 ? this.lstCompany2 : "",
        this.inputFromDate4 ? this.inputFromDate4.split("-").join("") : "",
        this.inputToDate5 ? this.inputToDate5.split("-").join("") : "",
        this.search_no2 ? this.search_no2 : "",
        this.partner2 ? this.partner2 : "",
        this.user.THR_ABEMP_PK,
        this.activeStatus2 ? "Y" : "N"
      ]);
    },

    CurrentDate() {
      let date = new Date();
      let yyyy = date.getFullYear();
      let month = ("0" + (date.getMonth() + 1)).slice(-2);
      let day = ("0" + date.getDate()).slice(-2);
      return yyyy + "-" + month + "-" + day;
    },

    onSelectionChanged_A(e) {
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
      const currentDeselectedRowKeys = e.currentDeselectedRowKeys;
      const allSelectedRowKeys = e.selectedRowKeys;
      const allSelectedRowsData = e.selectedRowsData;

      selectedRow = e.selectedRowsData;

      // ...
    },

    onSelectionChanged_C(e) {
      this.currentSelectedRowKeys_cancel = e.currentSelectedRowKeys;
      const currentDeselectedRowKeys_cancel = e.currentDeselectedRowKeys;
      const allSelectedRowKeys_cancel = e.selectedRowKeys;
      const allSelectedRowsData_cancel = e.selectedRowsData;

      selectedRowCancel = e.selectedRowsData;

      // ...
    },

    async onProcessTab(p_procedure_name, param) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param
      };
      const result = await this._dsoCall(dso, "process", false);     
      if(result)
        {
        this.showNotification("success", this.$t("success"), "", 10000);
        }
        return;
      // if (result[0] != 0) {
      //   if(result)
      //   {
      //   this.showNotification("success", this.$t("success"), "", 10000);
      //   }
      //   return;
      // }
    },
   

    onProcess(paramsData, procedure_name, htype) {
             if (htype == "APPROVE") {
                  setTimeout(()=>{
                   this.onProcessTab(procedure_name, paramsData).then(() => {
                     this.searchApprove() 
                   })                            
                  },100)     
                                 
                } else {
                  if (htype == "CANCEL") {
                  setTimeout(()=>{
                   this.onProcessTab(procedure_name, paramsData) .then(() => {   
                     this.searchCancel()
                  })             
                  },500)                                                     
                  }

                }

      // this.isProcessing = true;
      // this.$axios
      //   .$post("dso/callproc", {
      //     proc: procedure_name,
      //     para: paramsData
      //   })
      //   .then(res => {         
      //     if (res.data.length) {
      //       if (res.data.length == 1) {
      //         if (res.data[0].hasOwnProperty("ERRMSG")) {
      //           this.showNotification(
      //             "danger",
      //             "Error Occurs",
      //             res.data[0].ERRMSG
      //           );
      //         } else {
      //           this.showNotification(
      //             "danger",
      //             "Message",
      //             res.data[0].MSG
      //           );
      //           if (htype == "APPROVE") {
      //             this.searchApprove();
      //           } else {
      //             if (htype == "CANCEL") {
      //               this.searchCancel();
      //             }
      //           }
      //         }
      //       }
      //       this.resultList = res.data;
      //     } else {
      //       this.resultList = [];
      //     }
      //   })
      //   .catch(e => {
      //     this.showNotification("danger", "Error Occurs", e.message);
      //   })
      //   .then(() => {
      //     this.isProcessing = false;
      //   });
    },

    onApprove() {
      var pk_str = "";
      for (var i in selectedRow) {
        if (pk_str == "") {
          pk_str = selectedRow[i].PK;
        } else {
          pk_str = pk_str + "|" + selectedRow[i].PK;
        }
      }
       this.onProcess([pk_str,this.user.PK,'N'], "LG_PRO_2010030", "APPROVE");
    },

    OnCancel() {
      for (var i in selectedRowCancel) {
        this.onProcess([selectedRowCancel[i].PK , this.user.PK], "LG_PRO_2010030_1", "CANCEL");
      }
    },

    async getDataGridApprove(p_params) {
      let pa = [];
      if (p_params) {
        let p_factory =
          p_params[1] == "" || p_params[1] == "null" || p_params[1] == undefined
            ? ""
            : p_params[1];
        let p_from_dt =
          p_params[2] == "" || p_params[2] == "null" || p_params[2] == undefined
            ? ""
            : p_params[2];
        let p_to_dt =
          p_params[3] == "" || p_params[3] == "null" || p_params[3] == undefined
            ? ""
            : p_params[3];
        let p_search_no =
          p_params[4] == "" || p_params[4] == "null" || p_params[4] == undefined
            ? ""
            : p_params[4];
        let p_partner =
          p_params[5] == "" || p_params[5] == "null" || p_params[5] == undefined
            ? ""
            : p_params[5];
        let p_emp_pk =
          p_params[6] == "" || p_params[6] == "null" || p_params[6] == undefined
            ? ""
            : p_params[6];
        let p_emp_yn =
          p_params[7] == "" || p_params[7] == "null" || p_params[7] == undefined
            ? ""
            : p_params[7];

        pa = [
          p_factory,
          p_from_dt,
          p_to_dt,
          p_search_no,
          p_partner,
          p_emp_pk,
          p_emp_yn
        ];
      }
      const dso = {
        type: "grid",
        selpro: "LG_SEL_2010030_1",
        para: pa //type array[]
      };
      this.dataListApprove = await this._dsoCall(dso, "select", true);
    },

    async getDataCancel(p_params) {
      let pa = [];
      if (p_params) {
        let p_factory =
          p_params[1] == "" || p_params[1] == "null" || p_params[1] == undefined
            ? ""
            : p_params[1];
        let p_from_dt =
          p_params[2] == "" || p_params[2] == "null" || p_params[2] == undefined
            ? ""
            : p_params[2];
        let p_to_dt =
          p_params[3] == "" || p_params[3] == "null" || p_params[3] == undefined
            ? ""
            : p_params[3];
        let p_search_no =
          p_params[4] == "" || p_params[4] == "null" || p_params[4] == undefined
            ? ""
            : p_params[4];
        let p_partner =
          p_params[5] == "" || p_params[5] == "null" || p_params[5] == undefined
            ? ""
            : p_params[5];
        let p_emp_pk =
          p_params[6] == "" || p_params[6] == "null" || p_params[6] == undefined
            ? ""
            : p_params[6];
        let p_emp_yn =
          p_params[7] == "" || p_params[7] == "null" || p_params[7] == undefined
            ? ""
            : p_params[7];

        pa = [
          p_factory,
          p_from_dt,
          p_to_dt,
          p_search_no,
          p_partner,
          p_emp_pk,
          p_emp_yn
        ];
      }
      const dso = {
        type: "grid",
        selpro: "LG_SEL_2010030_2",
        para: pa //type array[]
      };
      this.dataListCancel = await this._dsoCall(dso, "select", true);
    },

    OnShowDetail_Approve() {
      this.$refs.dialogTest.isShowLeft = true;
      this.$refs.dialogTest.modelMaster.PK = this.currentSelectedRowKeys[0].PK;
      this.$refs.dialogTest.DSO_210020_1("select");
      this.$refs.dialogTest.DSO_GRD_2010020_2("select");
      this.$refs.dialogTest.isProcessing = false;
      this.$refs.dialogTest.isPopYN = true;
      this.$refs.dialogTest.onShowLeft();
    },

    OnShowDetail_Cancel() {
      this.$refs.dialogTest_c.isShowLeft = true;
      this.$refs.dialogTest_c.modelMaster.PK = this.currentSelectedRowKeys_cancel[0].PK;
      this.$refs.dialogTest_c.DSO_210020_1("select");
      this.$refs.dialogTest_c.DSO_GRD_2010020_2("select");
      this.$refs.dialogTest_c.isProcessing = false;
      this.$refs.dialogTest_c.isPopYN = true;
      this.$refs.dialogTest_c.onShowLeft();
    }
  }
};
</script>
