<template v-slot:default="{ row, rowIndex }">
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row dense>
      <v-col md="12">
        <v-row dense>
          <v-col cols="3">
            <v-row align="center" justify="space-between" no-gutters>
              <!-- <v-col md="4" class="pl-1">
                <BaseSelect :label="$t('Day_Type')" v-model="itemovertime" :lstData="lstdatetype" item-text="NAME"
                  item-value="VAL" :text_all="$t('')" @change="onSearch" />
              </v-col> -->
              <v-col md="6" class="pl-1">
                <BaseDatePicker start :label="$t('date_from')" v-model="date_from" @returnValue="date_from = $event"
                  dense outlined @change="onSearch"></BaseDatePicker>
              </v-col>
              <v-col md="6" class="pl-1">
                <BaseDatePicker today :label="$t('base_date')" v-model="base_date" @returnValue="base_date = $event"
                  dense outlined @change="onSearch"></BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="4" class="pt-3">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="6" class="pr-2">
                <BaseInput v-model="txt_search_employee_name" :label="$t('task_name')" @keyPressEnter="onSearch()"
                  @change="onSearch" />
              </v-col>
              <v-col md="6" pl-2>
                <BaseSelect :label="$t('startus')" v-model="itemreporttype" :lstData="lstreporttype" item-text="NAME"
                  item-value="CODE" :text_all="$t('ALL')" />
              </v-col>

            </v-row>
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"
                @onclick="onClick('searchTab3')" />
            </div>
          </v-col>
          <v-col md="1" class="pl-5">
            <div class="d-flex justify-center">
              <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing"
                @onclick="onClick('addRowTab3')" />
            </div>
          </v-col>
          <v-col md="1" class="pl-5">
            <div class="d-flex justify-center">
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"
                @onclick="onClick('saveTab3')" />
            </div>
          </v-col>
          <v-col md="1" class="pr-2">
            <template v-if="true">
              <div class="d-flex justify-center">
                <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onReport2" />
              </div>
            </template>
          </v-col>
          <v-col md="1">
            <template>
              <div class="d-flex justify-center">
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"
                  @onclick="onClick('delRowTab3')" />
              </div>
            </template>
          </v-col>
        </v-row>
        <v-row dense>
          <!-- :autoresize="true" -->
          <BaseGridView column-resizing-mode="widget" ref="grdViewTab3" :max_height="limitHeight"
            selectionmode="singlecell" :editable="true" :headertype="1" :header="headerGrdViewTab3"
            sel_procedure="SW_SEL_SWSY011_NOCACHE" upd_procedure="SW_UPD_SWSY011" :filter_paras="[
              this.date_from,
              this.base_date,
              this.txt_search_employee_name,
              this.itemreporttype,
            ]" :update_paras="[
              'PK',
              'TASK_DATE',
              'TASK_NAME',
              'JOB_DETAIL',
              'START_DATE',
              'END_DATE',
              'HOURS',
              'THR_EMPLOYEE_PK',
              'REQUEST_BY',
              'STATUS',
              'DEPARTMENT_CODE',  // Verify this is here
              'DESCRIPTION',
              'PIC',
              'COMPLETE_DATE',
              'SUPPORT_BY'

            ]" @cellDblClick="onCellDblClick" @cellClick="onCellClick">
          </BaseGridView>
        </v-row>
      </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <employee-dialog ref="employeeDialog" :headers="columnHeaders" @callBackData="mappingEmp"></employee-dialog>
    <!-- <employee-dialog ref="employeeDialog2" :headers="columnHeaders" @callBackData="mappingManager"></employee-dialog> -->
  </v-container>
</template>
<script>
import WarehouseDialogTwo from "@/components/dialog/WarehouseDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import EmployeeDialog2 from "@/components/dialog/EmployeeDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],
  components: {
    "alert-dialog": AlertDialog,
    WarehouseDialogTwo,
    EmployeeDialog,
    EmployeeDialog2,
  },
  data: () => ({
    cbo_type_overtime: [],
    cbo_department: [],
    columnHeaders: [],
    userList: [],
    selectedUser: "",
    listStatus: [],
    selected_status: "",
    v_show: "status",
    dataList: [],
    selectedCompany: "",
    cbo_payment_type: [],
    base_date: "",
    date_from: "",
    PK_report2: "",
    txt_search_employee_name: "",
    txt_search_status: "",
    txtFormTab3: "",
    itemovertime: "",
    itemreporttype: "",
    itemTransType: "",
    cbo_confirm_status: [],
    cbo_report_type: [],
    lstreporttype: [],
    lstdatetype: [
      {
        NAME: "Request Date Overtime",
        VAL: "1",
      },
      {
        NAME: "Create Date",
        VAL: "2",
      },
    ],
    headerGrdViewTab3: [],
  }),
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.cbo_type_overtime = await this._getCommonCode(
      "SWSY011",
      this.selectedCompany
    );
    this.cbo_department = await this._getCommonCode("SWSY011-02", this.selectedCompany);
    this.lstreporttype = await this._getCommonCode("SWSY011", this.selectedCompany);
    this.cbo_report_type = await this._getCommonCode("SWSO870_02", this.selectedCompany);
    this.initHeader();
  },
  watch: {
    selectedCompany(value) {
      if (value && this.isProcess == false) {
        this.isProcess = true;
        this.onClick("searchTab3");
      }
    },
  },

  mounted() { },
  computed: {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 170;
    },
  },

  methods: {
    getRowClass(rowIndex, item) {
      return this.rowClasses(rowIndex, item);
    },
    emitReportType() {
      this.$emit('report-type-changed', this.itemreporttype);
    },

    async onClick(action) {
      switch (action) {
        case "searchTab3":
          this.$refs.grdViewTab3.loadData();
          break;
        case "addRowTab3":
          const today = new Date();
          this.$refs.grdViewTab3.addRowStruct({
            PK: "",
            TASK_DATE: today,  // Set default to today
            TASK_NAME: "",
            JOB_DETAIL: "",
            START_DATE: "",
            END_DATE: "",
            HOURS: "",
            THR_EMPLOYEE_PK: "",
            REQUEST_BY: "",
            STATUS: "01",  // Set default to pending
            DEPARTMENT_CODE: "",
            DESCRIPTION: "",
            PIC: "",
            COMPLETE_DATE: "",
            SUPPORT_BY: "",
          });
          break;
        case "delRowTab3":
          this.$refs.grdViewTab3.deleteRows();
          break;
        case "saveTab3":
          if (await this.OnValidate()) {
            await this.$refs.grdViewTab3.saveData();
          }
          break;
      }
    },

    onCellDblClick({ data, column, rowType }) {
      if (rowType === "data") {
        switch (column.datafield) {
          case "REQUEST_BY":
            this.openEmployeeDialog(data, column.datafield);
            break;
          case "SUPPORT_BY":
            this.openEmployeeDialog(data, column.datafield);
            break;
          case "PIC":
            this.openEmployeeDialog(data, column.datafield);
            break;
          default:
            break;
        }
      }
    },

    openEmployeeDialog(item, field) {
      this.$refs.employeeDialog.dialogIsShow = true;
      this.columnHeaders = [];
      this.selectedUser = { ...item };
      this.currentField = field; // Thêm dòng này để lưu trường đang được chọn
    },

    mappingEmp(item) {
      this.userList = this.$refs.grdViewTab3.getDataSource();
      const userIdx = this.userList.findIndex(
        (x) => x.PK === this.selectedUser.PK
      );
      if (userIdx > -1) {
        if (!this.userList[userIdx]._rowstatus) {
          this.userList[userIdx]._rowstatus = "u";
        }

        // Kiểm tra currentField để cập nhật đúng trường được chọn
        switch (this.currentField) {
          case "REQUEST_BY":
            this.userList[userIdx].REQUEST_BY = item.FULL_NAME;
            break;
          case "SUPPORT_BY":
            this.userList[userIdx].SUPPORT_BY = item.FULL_NAME;
            break;
          case "PIC":
            this.userList[userIdx].PIC = item.FULL_NAME;
            break;
          default:
            break;
        }
        this.userList[userIdx].THR_EMPLOYEE_PK = item.PK;
      }
      this.$refs.grdViewTab3.setDataSource(this.userList);
    },

    OnValidate() {
      let arrDataSource = this.$refs.grdViewTab3.getDataSource();
      let hasIncompleteData = false;
      let duplicateID = [];
      let duplicateDate = [];
      for (let i = 0; i < arrDataSource.length; i++) {
        if (!this._hasValue(arrDataSource[i].TASK_NAME)) {
          this.$refs.alertDialog.showAlert(
            "warning",
            "warning",
            this.$t("Pls_do_not_leave_Job_Subject_blank")
          );
          return false;
        }

      }
      return true;
    },

    async onDeleteCf() {
      const data = this.$refs.grdViewTab3.getData();
      if (data.length === 0) {
        this.$refs.alertDialog.showAlert(
          "warning",
          "warning",
          this.$t("no_data_to_delete")
        );
        return;
      }

      this.$refs.grdViewTab3.deleteRows();
      // this.$refs.grdViewTab3.saveData();
    },
    async onSearch() {
      try {
        this.$refs.grdViewTab3.select_mode = "Multiple";
        await this.$refs.grdViewTab3.loadData();
      } catch (error) {
        console.error("Error loading data:", error); // Xử lý lỗi nếu có
      }
    },

    onCellClick(e) {
      this.PK = e.data.PK;
      this.PK_report2 = this.PK;
    },


    async onReport2() {

      let p_param = [
        this.date_from,
        this.base_date,
        this.txt_search_employee_name,
        this.itemreporttype,
      ];

      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let report_name_ext = "xlsx";
      let excel = [];
      let report = "rpt_swsy011_daily_task_entry";

      try {
        console.log("Parameters:", p_param);
        let response = await this.$axios.$get("/dso/makereport", {
          responseType: "blob",
          params: {
            template: "report/sw/sy/" + report + ".xlsx",
            excel: JSON.stringify([
              {
                insertRange: [
                  {
                    range: "A1:K3",
                    proc: "SW_SEL_SWSY011_NOCACHE",
                    params: [...p_param], //SW_SEL_SW10110_export_custom
                  },
                ],
                insertRows: [
                  {
                    startRow: 5,
                    proc: "SW_SEL_SWSY011_NOCACHE",
                    params: [...p_param],
                    stringColumns: ["FAC", "ITEM_CODE"],
                    subStyle: {
                      font: { bold: true },
                      fill: {
                        type: "pattern",
                        pattern: "solid",
                        fgColor: { argb: "FFE599" },
                        bgColor: { argb: "FFE599" },
                      },
                    },
                  },
                ],
              },
            ]),
            convert: "xlsx",
          },
        });
        console.log("Response from API:", response);
        console.log("Blob size:", response.size);
        this._ExcelSaveAs(response, report + "." + "xlsx");

      } catch (e) {
        console.error("Error while exporting report:", e);
        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
      }
    },


    onChangeType() {
      switch (this.m_type) {
        case "STATUS_YN":
          this.v_show = "STATUS_YN";
          break;
      }
    },
    initHeader() {
      this.headerGrdViewTab3 = [
        {
          dataField: "PK",
          caption: this.$t("PK"),
          allowEditing: false,
          visible: false,
        },

        {
          dataField: "department",
          caption: this.$t("No"),
          allowEditing: false,
          width: 60,
          fixed: false,
          visible: false,
        },
        {
          dataField: "TASK_NAME",
          caption: this.$t("Job Subject"),
          allowEditing: true,
          width: 220,
          fixed: true,
        },
        {
          dataField: "JOB_DETAIL",
          caption: this.$t("Job In Details"),
          allowEditing: true,
          width: 380,
          fixed: true
        },
        {
          dataField: "REQUEST_BY",
          caption: this.$t("Request By"),
          allowEditing: true,
          fixed: false,
          width: 120,
        },
        {
          dataField: "TASK_DATE",
          caption: this.$t("Requested date"),
          allowEditing: true,
          // fixed: true,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          width: 100,
          defaultValue: new Date() // Set default value to current date
        },
        {
          dataField: "PIC",
          caption: this.$t("PIC"),
          allowEditing: true,
          fixed: false,
          width: 120,
        },
        {
          dataField: "SUPPORT_BY",
          caption: this.$t("Support By"),
          allowEditing: true,
          width: 120,
          // formatFloat: "0.0",
          fixed: false
        },
        {
          dataField: "START_DATE",
          caption: this.$t("Start Date"),
          allowEditing: true,
          // fixed: true,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          width: 100,
        },
        {
          dataField: "END_DATE",
          caption: this.$t("End Date"),
          allowEditing: true,
          // fixed: true,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          width: 100,
        },
        {
          dataField: "COMPLETE_DATE",
          caption: this.$t("Actual complete date"),
          allowEditing: true,
          // fixed: true,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          width: 100,
        },
        {
          dataField: "STATUS", // Đổi thành STATUS thay vì STATUS_NAME
          caption: this.$t("Status"),
          allowEditing: true,
          lookup: {
            dataSource: this.cbo_type_overtime,
            displayExpr: "NAME",
            valueExpr: "CODE",
          },
          visible: true,
          width: 90,
          defaultValue: "01" // Set default value to "01" for pending status
        },
        {
          dataField: "DEPARTMENT_CODE", // Đổi thành STATUS thay vì STATUS_NAME
          caption: this.$t("Department"),
          allowEditing: true,
          lookup: {
            dataSource: this.cbo_department,
            displayExpr: "NAME",
            valueExpr: "CODE",
          },
          visible: true,
          width: 90
        },
        {
          dataField: "THR_EMPLOYEE_PK",
          caption: this.$t("employee_pk"),
          allowEditing: true,
          // fixed: true,
          visible: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          allowEditing: true,
          width: 420,
        },


      ];
    },
  },
};
</script>

<style>
.cellChanged8020040_01 {
  background-color: #ffffcc !important;
}
</style>
