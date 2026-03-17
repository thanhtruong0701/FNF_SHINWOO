<template>
<v-container fluid class="pa-0">
  <v-row no-gutters>
    <v-col cols="12">
      <!-- Search Panel -->
      <v-row align="center" justify="center">
        <v-col cols="12">
          <v-card outlined tile>
            <v-container fluid class="py-0">
              <v-row dense align="center">
                <v-col lg="2" md="2" sm="2" cols="12">
                  <v-select v-model="model_search.v_app_Company" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company', _dictformid)" persistent-hint return-object single-line></v-select>
                </v-col>
                <v-col lg="2" md="2" sm="2" cols="12">
                  <v-select v-model="model_search.v_app_Factory" :items="dataList.lstFactory" item-text="CODEDESC" item-value="CODEKEY" :label="$t('factory', _dictformid)" persistent-hint return-object single-line></v-select>
                </v-col>
                <v-col lg="1" md="1" sm="1" cols="12">
                  <date-picker :label="'date_from'" @returnValue="model_search.v_app_FromDt = $event"></date-picker>
                </v-col>
                <v-col lg="1" md="1" sm="1" cols="12">
                  <date-picker :label="'date_to'" @returnValue="model_search.v_app_ToDt = $event"></date-picker>
                </v-col>
                <v-col lg="2" md="1" sm="1" cols="12">
                  <v-select v-model="model_search.v_app_WH_Search" :items="dataList.lstWH" item-text="CODEDESC" item-value="CODEKEY" :label="$t('warehouse', _dictformid)" persistent-hint return-object single-line></v-select>
                </v-col>
                <v-col lg="2" md="2" sm="2" cols="12">
                  <v-text-field clearable dense hide-details outlined :label="$t('search no', _dictformid)" v-model="model_search.v_app_search_no"></v-text-field>
                </v-col>

                <v-col lg="1" md="2" sm="1" cols="12">
                  <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user', _dictformid)" v-model="model_search.v_app_user_yn"></v-checkbox>
                </v-col>
                <v-col lg="1" md="2" sm="1" cols="12">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="OnsearchApprove">
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn icon tile color="success" v-on="on" :disabled="isProcessing" @click="OnProcessApprove">
                        <v-icon>mdi-check-decagram</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("approve") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn icon tile color="success" v-on="on" :disabled="isProcessing" @click="OnViewApprove">
                        <v-icon>mdi-folder-search-outline</v-icon>
                      </v-btn>

                    </template>
                    <span>{{ $t("view slip") }}</span>
                  </v-tooltip>
                </v-col>
                <!--v-col lg="1" md="3" sm="3" cols="12" class="text-right" >
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="searchApprove">
                      <v-icon>mdi-magnify</v-icon>                     
                       </v-btn>
                         <v-btn   @click="onApprove">Approve </v-btn>
                       <v-btn>View Detail </v-btn>
                  </v-col-->

              </v-row>
            </v-container>
          </v-card>
        </v-col>
      </v-row>
      <!-- Data Table -->
      <v-row align="center" justify="center">
        <v-col cols="12" class="py-0">
          <v-card outlined tile v-resize="onResize">
            <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataListApprove" :height="heightGridApprove" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" @selection-changed="onSelectionChanged_A">
              <DxEditing :allow-updating="true" mode="cell" />
              <DxPaging :enabled="false" />

              <DxColumn edit-cell-template="chk-yn-template" data-field="CHK_YN" :caption="$t('chk_yn')" :showEditorAlways="true"></DxColumn>
              <DxColumn data-field="STATUS" :caption="$t('status', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="PK" :caption="$t('pk', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="SLIP_NO" :caption="$t('slip_no', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="PROD_DATE" :caption="$t('prod_date', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="TSA_SALEORDER_PK" :caption="$t('tsa_saleorder_pk', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="REF_NO" :caption="$t('ref_no', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="WAREHOUSE_NAME" :caption="$t('warehouse_name', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="LINE_NAME" :caption="$t('line_name', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="CHARGER_NAME" :caption="$t('charger_name', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="REMARKS" :caption="$t('remarks', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="CREATE_BY" :caption="$t('create_by', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="SUBMIT" :caption="$t('submit', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="APPROVE" :caption="$t('approve', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="CANCEL" :caption="$t('cancel', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <template #chk-yn-template="{ data }">
                <input class="mx-2" type="checkbox" :checked="data.value === 'Y' ? true : false" @change="valueChanged($event.target.checked, data.column.dataField, data.data.PK)">
              </template>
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
              <v-row dense align="center">
                <v-col lg="2" md="2" sm="1" cols="12">
                  <v-select v-model="model_search.v_can_Company" :items="dataList.lstCompany2" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company', _dictformid)" persistent-hint return-object single-line></v-select>
                </v-col>
                <v-col lg="2" md="2" sm="1" cols="12">
                  <v-select v-model="model_search.v_can_Factory" :items="dataList.lstFactory2" item-text="CODEDESC" item-value="CODEKEY" :label="$t('factory', _dictformid)" persistent-hint return-object single-line></v-select>
                </v-col>
                <v-col lg="1" md="1" sm="1" cols="12">
                  <date-picker :label="'date_from'" @returnValue="model_search.v_can_FromDt = $event"></date-picker>
                </v-col>
                <v-col lg="1" md="1" sm="1" cols="12">
                  <date-picker :label="'date_to'" @returnValue="model_search.v_can_ToDt = $event"></date-picker>
                </v-col>
                <v-col lg="2" md="2" sm="1" cols="12">
                  <v-select v-model="model_search.v_can_WH_Search" :items="dataList.lstWH2" item-text="CODEDESC" item-value="CODEKEY" :label="$t('warehouse', _dictformid)" persistent-hint return-object single-line></v-select>
                </v-col>
                <v-col lg="2" md="2" sm="2" cols="12">
                  <v-text-field clearable dense hide-details outlined :label="$t('search no', _dictformid)" v-model="model_search.v_can_search_no"></v-text-field>
                </v-col>

                <v-col lg="1" md="2" sm="1" cols="12">
                  <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user', _dictformid)" v-model="model_search.v_can_user_yn"></v-checkbox>
                </v-col>
                <v-col lg="1" cols="12" class="text-right">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="OsearchCancel">
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn icon tile color="error" v-on="on" :disabled="isProcessing" @click="OnProcessCancel">
                        <v-icon>mdi-checkerboard-remove</v-icon>
                      </v-btn>

                    </template>
                    <span>{{ $t("cancel") }}</span>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn icon tile color="success" v-on="on" :disabled="isProcessing" @click="OnViewCancel">
                        <v-icon>mdi-folder-search-outline</v-icon>
                      </v-btn>

                    </template>
                    <span>{{ $t("view slip") }}</span>
                  </v-tooltip>
                  <!--v-btn   @click="OnCancel">Cancel </v-btn>
                       <v-btn>View Detail </v-btn-->
                </v-col>
                <!--v-col  lg="1" md="1" sm="1" cols="12">
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="searchCancel"><v-icon>mdi-magnify</v-icon> </v-btn>
                  </v-col>
                  <v-col md="1" sm="1" cols="12">
                    <v-btn   @click="OnCancel">Cancel </v-btn>
                  </v-col>
                  <v-col md="1" sm="1" cols="12">
                    <v-btn>View Detail </v-btn>
                  </v-col-->
              </v-row>
            </v-container>
          </v-card>
        </v-col>
      </v-row>

      <!-- Data Table -->
      <v-row align="center" justify="center">
        <v-col cols="12" class="py-0">
          <v-card outlined tile v-resize="onResize">
            <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataListCancel" :height="heightGridCancel" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :hover-state-enabled="true" @selection-changed="onSelectionChanged_C">

              <DxEditing :allow-updating="true" mode="cell" />
              <DxPaging :enabled="false" />

              <DxColumn data-field="STATUS" :caption="$t('status', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="PK" :caption="$t('pk', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="SLIP_NO" :caption="$t('slip_no', 'common')" dataType="string" :allow-editing="false" width="150" css-class="cell-align-left" />
              <DxColumn data-field="PROD_DATE" :caption="$t('prod_date', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="TSA_SALEORDER_PK" :caption="$t('tsa_saleorder_pk', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="REF_NO" :caption="$t('ref_no', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="WAREHOUSE_NAME" :caption="$t('warehouse_name', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="LINE_NAME" :caption="$t('line_name', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="CHARGER_NAME" :caption="$t('charger_name', 'common')" dataType="string" :allow-editing="false" width="200" css-class="cell-align-left" />
              <DxColumn data-field="REMARKS" :caption="$t('remarks', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="CREATE_BY" :caption="$t('create_by', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="SUBMIT" :caption="$t('submit', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="APPROVE" :caption="$t('approve', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxColumn data-field="CANCEL" :caption="$t('cancel', 'common')" dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
              <DxEditing :allow-updating="true" mode="cell" />
            </DxDataGrid>
          </v-card>
        </v-col>
      </v-row>

    </v-col>
  </v-row>

</v-container>
</template>

<script>
import {
  DxSelectBox
} from "devextreme-vue";
import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import SpecGroupDialog from '@/components/dialog/SpecGroupDialog'
import AlertDialog from '@/components/dialog/AlertDialog'
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
import DeleteDialog from "@/components/dialog/DeleteDialog"
import SaleOrderDialog from '@/components/dialog/SaleOrderDialog'

var selectedRow = []
var selectedRowCancel = []
export default {

  layout: 'default',
  middleaware: 'user',

  components: {
    ConfirmDialog,
    AlertDialog,
    FreeItemDialog,
    ActionConfirm,
    DeleteDialog,
    SaleOrderDialog,
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    partnerdialog: () => import("@/components/dialog/PartnerDialog"),
    partnerlocdialog: () => import("@/components/dialog/PartnerLocDialog"),
    DatePicker: () => import("@/components/control/DatePicker")
  },

  data: () => ({
    allMode: 'allPages',
    checkBoxesMode: 'onClick',
    activeStatus: true,

    dataList: {
      lstCompany: [],
      lstCompany2: [],
      lstFactory: [],
      lstFactory2: [],
      lstWH: [],
      lstWH2: [],
      lstWH: [],
      lstW_PROCESS: [],
      lstLine: [],
      lstShift: []
    },
    //lstCompany:[],
    //lstCompany2:[],
    //itemCompany:[],

    //lstFactory:[],
    //lstFactory2:[],
    //itemFactory:[],

    //lstWH:[],
    //lstWH2:[],
    //itemWarehouse:[],

    dataListApprove: [],
    dataListCancel: [],

    resultList: [],

    model_search: {
      v_app_FromDt: "",
      v_app_ToDt: "",
      v_can_FromDt: "",
      v_can_ToDt: "",
      v_app_Company: "",
      v_can_Company: "",
      v_app_Factory: "",
      v_can_Factory: "",
      v_app_WH_Search: "",
      v_can_WH_Search: "",
      v_app_search_no: "",
      v_can_search_no: "",
      v_app_user_yn: true,
      v_can_user_yn: true
    },

  }),

  mounted() {
    this.LG_LST_4080010_LISTBOX(["COMPANY", "", this.user.PK]);
    this.LG_LST_4080010_LISTBOX(["FACTORY", "", this.user.PK]);
    this.LG_LST_4080010_LISTBOX(["WARE_HOUSE", "", this.user.PK]); //this.v_Company
    /*this.inputFromDate = this.CurrentDate(),
    this.inputToDate   = this.CurrentDate(),
    this.inputFromDate4 = this.CurrentDate() ,
    this.inputToDate5 = this.CurrentDate() */

  },

  filters: {

  },

  computed: {

    user() {
      return this.$store.getters["auth/user"]
    },
    heightGridApprove() {
      return this.windowHeight * 0.3
    },
    heightGridCancel() {
      return this.windowHeight * 0.37
    },
    limitHeight() {
      return this.windowHeight - 220
    },

  },

  methods: {

    /*list load data listbox: */
    async LG_LST_4080010_LISTBOX(_param) {
      const dso = {
        type: 'list',
        selpro: 'LG_LST_4080010',
        para: _param
      }
      switch (_param[0]) {
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCompany.unshift({ CODEKEY: "", CODEDESC: "All" });
          this.model_search.v_app_Company = "";

          this.dataList.lstCompany2 = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCompany2.unshift({ CODEKEY: "", CODEDESC: "All" });
          this.model_search.v_can_Company = "";

          // this.onChangeField('lstCompanySearch');
          break;
        case "FACTORY":
          this.dataList.lstFactory = await this._dsoCall(dso, 'select', false);
          this.model_search.v_app_Factory = "";

          this.dataList.lstFactory2 = await this._dsoCall(dso, 'select', false);
          this.model_search.v_can_Factory = "";
          break;
        case "WARE_HOUSE":
          this.dataList.lstWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWH2 = await this._dsoCall(dso, 'select', false);
          this.model_search.v_app_WH_Search = "";
          this.model_search.v_can_WH_Search = "";
          break;
      }
    },

    getData(paramsData) {
      this.isProcessing = true
      this.$axios.$post("dso/callproc", {
          proc: "LG_SEL_2010020_1",
          para: paramsData
        })
        .then((res) => {

          if (res.data && res.data.length) {
            this.dataListApprove = res.data
          } else {
            this.dataListApprove = []
          }
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs'), e.message)
        })
        .then(() => {
          this.isProcessing = false
        })
    },

    OnsearchApprove() {

      this.getDataGridApprove([this.model_search.v_app_Factory, this.model_search.v_app_FromDt, this.model_search.v_app_ToDt,
        this.model_search.v_app_WH_Search, this.model_search.v_app_search_no, this.user.THR_ABEMP_PK,
        this.model_search.v_app_user_yn ? 'Y' : 'N', this.model_search.v_app_Company, this.user.PK
        /*, this.inputFromDate ? this.inputFromDate.split("-").join("") : ''
        , this.inputToDate ? this.inputToDate.split("-").join("") : ''
        , this.search_no ? this.search_no : ''
        , this.partner ? this.partner : ''
        , this.user.THR_ABEMP_PK
        , this.activeStatus ? 'Y' : 'N'*/
      ])
    },

    searchCancel() {
      let htype = '2'
      this.getDataCancel([htype, this.lstCompany2.PK ? this.lstCompany2.PK : '', this.inputFromDate4 ? this.inputFromDate4.split("-").join("") : '', this.inputToDate5 ? this.inputToDate5.split("-").join("") : '', this.search_no2 ? this.search_no2 : '', this.partner2 ? this.partner2 : '', this.user.THR_ABEMP_PK, this.activeStatus2 ? 'Y' : 'N'])
    },

    CurrentDate() {
      let date = new Date();
      let yyyy = date.getFullYear();
      let month = ("0" + (date.getMonth() + 1)).slice(-2);
      let day = ("0" + date.getDate()).slice(-2);
      return yyyy + "-" + month + "-" + day;
    },

    onSelectionChanged_A(e) {
      const currentSelectedRowKeys = e.currentSelectedRowKeys;
      const currentDeselectedRowKeys = e.currentDeselectedRowKeys;
      const allSelectedRowKeys = e.selectedRowKeys;
      const allSelectedRowsData = e.selectedRowsData;

      selectedRow = e.selectedRowsData;

      // ...
    },

    onSelectionChanged_C(e) {
      const currentSelectedRowKeys_cancel = e.currentSelectedRowKeys;
      const currentDeselectedRowKeys_cancel = e.currentDeselectedRowKeys;
      const allSelectedRowKeys_cancel = e.selectedRowKeys;
      const allSelectedRowsData_cancel = e.selectedRowsData;

      selectedRowCancel = e.selectedRowsData;

      // ...
    },

    onProcess(paramsData, procedure_name, htype) {
      this.isProcessing = true;
      this.$axios
        .$post("dso/callproc", {
          proc: procedure_name,
          para: paramsData
        })
        .then(res => {
          if (res.data.length) {
            if (res.data.length == 1) {
              if (res.data[0].hasOwnProperty("ERRMSG")) {
                this.showNotification("danger", "Error Occurs", res.data[0].ERRMSG);
              } else {
                this.showNotification("danger", "Message", res.data[0].MSG);
                if (htype == "APPROVE") {
                  this.searchApprove();
                } else {
                  if (htype == "CANCEL") {
                    this.searchCancel();
                  }
                }
              }

            }
            this.resultList = res.data;
          } else {
            this.resultList = [];
          }
        })
        .catch(e => {
          this.showNotification("danger", "Error Occurs", e.message);
        })
        .then(() => {
          this.isProcessing = false;
        });
    },

    onApprove() {
      var pk_str = ""
      for (var i in selectedRow) {
        if (pk_str == "") {
          pk_str = selectedRow[i].PK
        } else {
          pk_str = pk_str + "|" + selectedRow[i].PK
        }
      }

      this.onProcess([pk_str], "LG_PRO_2010020_APPROVE", "APPROVE")
    },

    OnCancel() {

      for (var i in selectedRowCancel) {
        this.onProcess([selectedRowCancel[i].PK], "LG_PRO_2010020_CANCEL", "CANCEL")
      }
    },
    //========================================================
    async getDataGridApprove(p_params) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4080020_approve",
        para: p_params //type array[]
      };
      this.dataListApprove = await this._dsoCall(dso, 'select', false);
    },
    async getDataCancel(p_params) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_4080010_search",
        para: p_params //type array[]
      };
      this.dataListCancel = await this._dsoCall(dso, 'select', false);
    },
  }
}
</script>
