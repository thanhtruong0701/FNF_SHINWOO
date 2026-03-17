<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card>
      <v-row dense align="stretch" justify="space-between">
        <v-col cols="3">
          <v-card outlined :height="masterContainerHeight">
            <BaseTabs @changed="tabChanged" ref="baseTabsRefs">
              <BaseTab :name="$t('groups')" tabname="groups" :eager="false">
                <div class="d-flex flex-column justify-center">
                  <v-container fluid class="">
                    <v-row dense align="center" justify="space-between">
                      <v-col lg="5" cols="12">
                        <BaseInput
                          v-model="txt_group_id"
                          :label="$t('group_id')"
                          @keyPressEnter="onSearch()"
                        />
                      </v-col>
                      <v-col lg="5" cols="12">
                        <BaseInput
                          v-model="txt_group_nm"
                          :label="$t('group_nm')"
                          @keyPressEnter="onSearch()"
                        />
                      </v-col>

                      <v-col lg="2" cols="12">
                        <div class="d-flex align-center justify-end">
                          <BaseButton
                            btn_type="icon"
                            icon_type="search"
                            :btn_text="$t('search')"
                            :disabled="false"
                            @onclick="onSearch"
                          />
                        </div>
                      </v-col>
                    </v-row>
                  </v-container>
                </div>
                <BaseGridView
                  ref="grdTags"
                  :header="grdHeader"
                  sel_procedure="mes_sel_meca020_tag_groups"
                  :multiselect="true"
                  :headertype="1"
                  :filter_paras="[this.txt_group_id, this.txt_group_nm]"
                  :height="gridHeight"
                  @cellClick="cellClick"
                />
              </BaseTab>
              <BaseTab
                :name="$t('groups_detail')"
                tabname="groups_detail"
                :eager="false"
              >
                <div class="d-flex flex-column justify-center">
                  <v-container fluid class="">
                    <v-row dense align="center" justify="space-between">
                      <v-col lg="5" cols="12">
                        <BaseInput
                          v-model="txt_tag_id"
                          :label="$t('tag_id')"
                          @keyPressEnter="onSearchTag()"
                        />
                      </v-col>
                      <v-col lg="5" cols="12">
                        <BaseInput
                          v-model="txt_tag_nm"
                          :label="$t('tag_nm')"
                          @keyPressEnter="onSearchTag()"
                        />
                      </v-col>

                      <v-col lg="2" cols="12">
                        <div class="d-flex align-center justify-end">
                          <BaseButton
                            btn_type="icon"
                            icon_type="search"
                            :btn_text="$t('search')"
                            :disabled="false"
                            @onclick="onSearchTag"
                          />
                        </div>
                      </v-col>
                    </v-row>
                  </v-container>
                </div>
                <BaseGridView
                  ref="grdTaglists"
                  :header="grdHeader2"
                  sel_procedure="mes_sel_meca020_tag_groups_detail_with_mt"
                  :multiselect="true"
                  :headertype="1"
                  :selectionmode="'checkbox'"
                  @onSelectionDataChanged="onGridSelectionChanged"
                  :filter_paras="[
                    this.txt_tag_id,
                    this.txt_tag_nm,
                    this.group_id,
                    this.selected_line,
                  ]"
                  :height="gridHeight"
                />
              </BaseTab>
            </BaseTabs>
          </v-card>
        </v-col>

        <v-col cols="9">
          <v-card outlined :height="masterContainerHeight">
            <v-row dense align="stretch" justify="space-between">
              <v-container fluid>
                <div class="d-flex flex-column justify-center">
                  <v-container fluid class="">
                    <v-row dense align="center" justify="space-between">
                      <v-col lg="2" cols="12">
                        <BaseSelect
                          :label="$t('machine')"
                          v-model="selected_line"
                          :lstData="line_list"
                          item-text="NAME"
                          item-value="CODE"
                        />
                      </v-col>
                      <v-col lg="2" cols="12">
                        <v-card outlined>
                          <v-row>
                            <v-col lg="8" class="pl-3 pa-0"
                              ><BaseInput
                                :label="$t('step_size')"
                                v-model="chartStepSize"
                              ></BaseInput
                            ></v-col>
                            <v-col
                              lg="4"
                              class="d-flex justify-center align-center pa-0"
                              ><BaseButton
                                btn_type="icon"
                                icon_type="reset"
                                :disabled="false"
                                @onclick="resetStepSize"
                            /></v-col>
                          </v-row>
                        </v-card>
                      </v-col>
                      <v-col lg="2" cols="12">
                        <DxDateBox
                          dense
                          type="datetime"
                          display-format="MM/dd/yyyy HH:mm"
                          v-model="date_from"
                          :label="$t('date_from')"
                          :placeholder="$t('date_from')"
                          :hint="$t('date_from')"
                          @valueChanged="changedFromDate"
                          class="pr-2"
                        />
                      </v-col>
                      <v-col lg="2" cols="12">
                        <DxDateBox
                          dense
                          type="datetime"
                          display-format="MM/dd/yyyy HH:mm"
                          v-model="date_to"
                          :label="$t('date_to')"
                          :placeholder="$t('date_to')"
                          :hint="$t('date_to')"
                          @valueChanged="changedToDate"
                          class="pr-2"
                        />
                      </v-col>
                      <v-col lg="1" cols="12">
                        <BaseButton
                          btn_type="icon"
                          icon_type="search"
                          :btn_text="$t('search')"
                          :disabled="false"
                          @onclick="onDrawChart"
                        />
                      </v-col>
                      
                    </v-row>
                  </v-container>
                </div>
              </v-container>
            </v-row>
            <v-row dense align="stretch" justify="space-between">
              <v-container fluid class="">
                <line-chart
                  ref="abctest"
                  :data="data"
                  @chartPointClick="onPointClick"
                  @chartResetZoom="resetZoom"
                   @chartDisplayPoint="displayPoint"
                ></line-chart>
              </v-container>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
    <v-card>
      <v-row dense align="stretch" justify="space-between">
        <v-col cols="12">
          <div class="d-flex flex-column align-center justify-center">
            <BaseGridView
              ref="grdDetailTags"
              :header="grdDetailHeader"
              sel_procedure=""
              :multiselect="true"
              :headertype="1"
              :filter_paras="[]"
              :height="gridHeight"
              :exportexcel2="exportAll"
            />
          </div>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
import LineChart from "@/components/control/LineChart.vue";
import "chartjs-adapter-date-fns";
import { enUS } from "date-fns/locale";
import jsPDF from "jspdf";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    "line-chart": LineChart,
  },
  /*############### data ##########################*/
  data: () => ({
    test: ["January", "February", "March", "April", "May", "June", "July"],
    txt_group_id: "",
    txt_group_nm: "",

    txt_tag_id: "",
    txt_tag_nm: "",

    selected_line: "",
    line_list: [],
    dt_from: "",
    dt_to: "",
    date_from: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      0,
      0,
      0
    ),
    date_to: new Date(),

    tab_control: 0,
    group_id: "",
    mt_comcode: "",
    machine_tags: [],
    rowsSelection: [{}],
    selectedRows: null,
    dynamicHeader: [],
    chartResult: [],
    point:false,
    chartStepSize: null,
    reNewData: null,
    data: {},
    exportAllData: [],
  }),
  /*############### created #######################*/
  created() {
    // this.getMachineTags()
    this.changedFromDate(this.date_from);
    this.changedToDate(this.date_to);
    this.getMachine();
  },
  /*############### watch ######################*/
  watch: {
    selected_line: async function () {
      this.onSearch();
    },
    chartStepSize() {
      // console.log(this.reNewData)
      if (this.reNewData != null) {
        this.reNewData.scales.y.ticks.stepSize = this.chartStepSize;
        this.data = { ...this.reNewData };
      }
    },
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this._calculateHeight(this.formContainerHeight, 40);
    },
    masterContainerHeight() {
      return this._calculateHeight(this.formContainerHeight, 70);
    },
    grdHeader() {
      return [
        {
          field: "group_id",
          width: 150,
          title: "group_id",
          alignment: "center",
        },
        {
          field: "group_nm",
          width: 150,
          title: "group_nm",
          alignment: "center",
        },
        {
          field: "remark",
          width: 150,
          title: "remark",
          alignment: "center",
        },
      ];
    },
    grdHeader2() {
      return [
        {
          field: "order_d",
          width: 50,
          title: "order",
          alignment: "right",
          type: "number",
        },
        {
          field: "tag_nm",
          width: 150,
          title: "tag_nm",
          alignment: "center",
        },
        {
          field: "min",
          width: 80,
          title: "filter_min",
          alignment: "right",
        },
        {
          field: "max",
          width: 80,
          title: "filter_max",
          alignment: "right",
        },
        {
          field: "colour",
          width: 50,
          title: "colour",
          alignment: "center",
        },
        {
          field: "uom",
          width: 50,
          title: "uom",
          alignment: "center",
        },
      ];
    },
    grdDetailHeader() {
      return this.dynamicHeader;
    },
  },
  /*############### mounted #######################*/
  mounted() {
    //this.changedFromDate(new Date())
    // this.changedToDate(new Date())
  },

  /*############### methods #######################*/
  methods: {
    resetStepSize() {
      this.chartStepSize = null;
    },
    async exportAll() {
      // console.log(this.selectedRows)
      this.dynamicHeader.push({
        field: "date_input",
        width: 200,
        title: "date_input",
        alignment: "center",
      });
      this.selectedRows.forEach((e) => {
        this.dynamicHeader.push({
          field: e.tag_nm,
          width: 200,
          title: e.tag_nm,
          alignment: "center",
        });
      });

      let data = this.exportAllData;
      setTimeout(async () => {
        await this.$refs.grdDetailTags.myGridOnExport(data);
        this.dynamicHeader = [];
      }, 1000);
    },
    onPointClick(point) {
      // console.log(point);
      //  this.$refs.grdDetailTags.setDataSource([])
      if (this.dynamicHeader.length <= 0) {
        for (var key in point) {
          if (point.hasOwnProperty(key)) {
            this.dynamicHeader.push({
              field: key,
              width: 200,
              title: key,
              alignment: "center",
            });
          }
        }

        setTimeout(() => {
          this.$refs.grdDetailTags.addRow(point);
        }, 1000);
        //
      }
      // console.log(point)
      this.$refs.grdDetailTags.addRow(point);
    },

    dateGen(date_from, date_to) {
      var dateNow = date_from;
      var dateFuture = date_to;

      var seconds = Math.floor((dateFuture - dateNow) / 1000);
      var minutes = Math.floor(seconds / 60);
      var hours = Math.floor(minutes / 60);
      var days = Math.floor(hours / 24);

      hours = hours - days * 24;
      minutes = minutes - days * 24 * 60 - hours * 60;
      //  console.log(days)
      //   console.log(hours)
      //   console.log(minutes)
      //seconds = seconds-(days*24*60*60)-(hours*60*60)-(minutes*60);
      var arr = [];

      if (days > 0) {
        if (
          moment(dateNow).format("YYYY-MM-DD") <
          moment(dateFuture).format("YYYY-MM-DD")
        ) {
          // var Difference_In_Time = Math.round(new Date(dateFuture).getTime() - new Date( dateNow).getTime());
          let from = new Date(moment(dateNow).format("YYYY-MM-DD"));
          let to = new Date(moment(dateFuture).format("YYYY-MM-DD"));
          const diffTime = Math.abs(from - to);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          let passHour = 24 - dateNow.getHours();
          let passminute = 60 - dateNow.getMinutes();
          for (let g = 0; g < diffDays; g++) {
            for (let i = dateNow.getHours(); i < 24; i++) {
              for (let j = dateNow.getMinutes(); j < 60; j++) {
                let str = "";
                let hour = i < 10 ? "0" + i + ":" : i + ":";
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                str =
                  dateNow.getFullYear() +
                  "/" +
                  (dateNow.getMonth() + 1) +
                  "/" +
                  (dateNow.getDate() + g) +
                  " " +
                  hour +
                  minute;
                arr.push(str);
              }
            }
          }
          let leftHours = 24 - passHour + hours;
          console.log("leftHours", leftHours);
          if (leftHours > 0) {
            for (let i = 0; i < leftHours; i++) {
              for (let j = 0; j < 60; j++) {
                let str = "";
                let hour = i < 10 ? "0" + i + ":" : i + ":";
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                str =
                  dateFuture.getFullYear() +
                  "/" +
                  (dateFuture.getMonth() + 1) +
                  "/" +
                  dateFuture.getDate() +
                  " " +
                  hour +
                  minute;
                arr.push(str);
              }
            }
          }
          if (minutes > 0) {
            for (let j = 0; j < minutes; j++) {
              let str = "";
              let hour =
                dateFuture.getHours() < 10
                  ? "0" + dateFuture.getHours() + ":"
                  : dateFuture.getHours() + ":";
              let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
              str =
                dateFuture.getFullYear() +
                "/" +
                (dateFuture.getMonth() + 1) +
                "/" +
                dateFuture.getDate() +
                " " +
                hour +
                minute;
              arr.push(str);
            }
          }
        } else {
          for (let g = 0; g < days; g++) {
            for (let i = 0; i < 24; i++) {
              for (let j = 0; j < 60; j++) {
                let str = "";
                let hour = i < 10 ? "0" + i + ":" : i + ":";
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                str =
                  dateNow.getFullYear() +
                  "/" +
                  (dateNow.getMonth() + 1) +
                  "/" +
                  (dateNow.getDate() + g) +
                  " " +
                  hour +
                  minute;
                arr.push(str);
              }
            }
          }
          if (hours > 0) {
            for (let i = 0; i < hours; i++) {
              for (let j = 0; j < 60; j++) {
                let str = "";
                let hour = i < 10 ? "0" + i + ":" : i + ":";
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                str =
                  dateFuture.getFullYear() +
                  "/" +
                  (dateFuture.getMonth() + 1) +
                  "/" +
                  dateFuture.getDate() +
                  " " +
                  hour +
                  minute;
                arr.push(str);
              }
            }
          }
          if (minutes > 0) {
            for (let j = 0; j < minutes; j++) {
              let str = "";
              let hour =
                dateFuture.getHours() < 10
                  ? "0" + dateFuture.getHours() + ":"
                  : dateFuture.getHours() + ":";
              let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
              str =
                dateFuture.getFullYear() +
                "/" +
                (dateFuture.getMonth() + 1) +
                "/" +
                dateFuture.getDate() +
                " " +
                hour +
                minute;
              arr.push(str);
            }
          }
        }
      } else {
        // console.log(moment(dateNow).format("YYYY-MM-DD"))
        //  console.log(moment(dateFuture).format("YYYY-MM-DD"))
        if (
          moment(dateNow).format("YYYY-MM-DD") <
          moment(dateFuture).format("YYYY-MM-DD")
        ) {
          //console.log("abc")
          // var Difference_In_Time = Math.round(new Date(dateFuture).getTime() - new Date( dateNow).getTime());
          let from = new Date(moment(dateNow).format("YYYY-MM-DD"));
          let to = new Date(moment(dateFuture).format("YYYY-MM-DD"));
          const diffTime = Math.abs(from - to);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          let passHour = 24 - dateNow.getHours();
          let passminute = 60 - dateNow.getMinutes();
          for (let g = 0; g < diffDays; g++) {
            for (let i = dateNow.getHours(); i < 24; i++) {
              for (let j = dateNow.getMinutes(); j < 60; j++) {
                let str = "";
                let hour = i < 10 ? "0" + i + ":" : i + ":";
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                str =
                  dateNow.getFullYear() +
                  "/" +
                  (dateNow.getMonth() + 1) +
                  "/" +
                  (dateNow.getDate() + g) +
                  " " +
                  hour +
                  minute;
                arr.push(str);
              }
            }
          }
          let leftHours = hours - passHour;
          if (leftHours > 0) {
            for (let i = 0; i < leftHours; i++) {
              for (let j = 0; j < 60; j++) {
                let str = "";
                let hour = i < 10 ? "0" + i + ":" : i + ":";
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                str =
                  dateFuture.getFullYear() +
                  "/" +
                  (dateFuture.getMonth() + 1) +
                  "/" +
                  dateFuture.getDate() +
                  " " +
                  hour +
                  minute;
                arr.push(str);
              }
            }
          }
          let leftMinutes = minutes - passminute;
          if (leftMinutes > 0) {
            for (let j = 0; j < leftMinutes; j++) {
              let str = "";
              let hour =
                dateFuture.getHours() < 10
                  ? "0" + dateFuture.getHours() + ":"
                  : dateFuture.getHours() + ":";
              let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
              str =
                dateFuture.getFullYear() +
                "/" +
                (dateFuture.getMonth() + 1) +
                "/" +
                dateFuture.getDate() +
                " " +
                hour +
                minute;
              arr.push(str);
            }
          }
        } else {
          //console.log("vô đây",moment(dateNow).format("YYYY-MM-DD"))
          if (hours > 0) {
            for (let i = dateNow.getHours(); i < dateFuture.getHours(); i++) {
              for (let j = 0; j < 60; j++) {
                let str = "";
                let hour = i < 10 ? "0" + i + ":" : i + ":";
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                str =
                  dateFuture.getFullYear() +
                  "/" +
                  (dateFuture.getMonth() + 1) +
                  "/" +
                  dateFuture.getDate() +
                  " " +
                  hour +
                  minute;
                arr.push(str);
              }
            }
          }
          if (minutes > 0) {
            for (let j = 0; j < minutes; j++) {
              let str = "";
              let hour =
                dateFuture.getHours() < 10
                  ? "0" + dateFuture.getHours() + ":"
                  : dateFuture.getHours() + ":";
              let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
              str =
                dateFuture.getFullYear() +
                "/" +
                (dateFuture.getMonth() + 1) +
                "/" +
                dateFuture.getDate() +
                " " +
                hour +
                minute;
              arr.push(str);
            }
          }
        }
      }
      return arr;
    },
    dateCheck(date_from, date_to) {
      var dateFuture = date_to;
      var dateNow = date_from;

      var seconds = Math.floor((dateFuture - dateNow) / 1000);
      var minutes = Math.floor(seconds / 60);
      var hours = Math.floor(minutes / 60);
      var days = Math.floor(hours / 24);

      hours = hours - days * 24;
      minutes = minutes - days * 24 * 60 - hours * 60;
      //seconds = seconds-(days*24*60*60)-(hours*60*60)-(minutes*60);
      var obj = { days: days, hours: hours, minutes: minutes };

      return obj;
    },
      resetZoom(){
      this.onDrawChart()
    },
      displayPoint(){
      this.point=!this.point;
      this.onDrawChart();
    },
    async onDrawChart() {
      this.dynamicHeader = [];
      let selectedRows = this.selectedRows;

      let columnNameStr = "";
      //console.log(data);

      //Đoạn này lấy các tag đã chọn tạo ra đoạn string dùng để query.
      if (selectedRows == null) {
        this.showNotification(
          "warning",
          this.$t("please_chose_the_tag_group_to_draw!"),
          "",
          5000
        );
      } else {
        for (let i = 0; i < selectedRows.length; i++) {
          const row = selectedRows[i];
          if (i == 0) {
            columnNameStr = columnNameStr + row.tag_id;
          } else {
            columnNameStr = columnNameStr + "," + row.tag_id;
          }
        }
        //END-Đoạn này lấy các tag đã chọn tạo ra đoạn string dùng để query.

        //Đoạn này lấy data từ database
        const inquiryInfo = await this._callProcedure(
          "mes_sel_meca020_casting_inquiry_data",
          [
            columnNameStr.replace(/\./g, "_"),
            this.selected_line,
            this.dt_from,
            this.dt_to,
          ]
        );
        //END-Đoạn này lấy data từ database

        //Đoạn này dùng để gen data cho trục X của chart, theo ngày user chọn
        var arr = this.dateGen(this.date_from, this.date_to);
        //END-Đoạn này dùng để gen data cho trục X của chart, theo ngày user chọn

        //Đoạn này xử lý data trả về từ db, loại các object null
        let joinedArr = [];
        selectedRows.forEach((row) => {
          let inquiryRaw = JSON.parse(JSON.stringify(inquiryInfo));
          let tagId = row.tag_id.replace(/\./g, "_");
          let tagNm = row.tag_nm;
          var newArray = inquiryRaw.filter(function (el) {
            return el[tagId] != null;
          });

          if (newArray.length > 0) {
            newArray.forEach((element) => {
              Object.keys(element).forEach((key) => {
                if (key !== tagId && key !== "date_input") {
                  delete element[key];
                }
              });
            });
            //console.log(newArray)
            joinedArr.push(newArray);
          } else {
            this.showNotification(
              "warning",
              this.$t(tagNm + " doesn't have any data!"),
              "",
              5000
            );
          }
        });
        //END-Đoạn này xử lý data trả về từ db, loại các object null

        //Đoạn này giúp thêm các object theo từng phút vào data lấy về từ database cho khớp với trục X( trục X theo từng phút, data đôi lúc không theo từng phút.)
        let tmpAbc = [];
        arr = arr.sort((a, b) => new Date(a).valueOf() - new Date(b).valueOf());
        for (let i = 0; i < joinedArr.length; i++) {
          let _tmpAbc = [];
          let _arr = [...arr];

          for (let j = joinedArr[i].length - 1; j >= 0; j--) {
            let data = joinedArr[i][j];
            let tag_id = Object.keys(data)[1];
            let tmpArr = null;
            let tmpIdx = _arr.findIndex((q) => q >= data["date_input"]); //loop ngược trong mảng data và tìm dòng này có date_input lớn hơn hoặc bằng so với trục X
            tmpArr = _arr.filter((q) => q >= data["date_input"]);
            _arr.splice(tmpIdx, tmpArr.length);
            // console.log(data["date_input"] + " arr", [...arr])
            // console.log(data["date_input"] + " tmpIdx", tmpIdx)
            // console.log(data["date_input"] + " tmpArr", tmpArr)

            for (let jj = tmpArr.length - 1; jj >= 0; jj--) {
              if (
                _tmpAbc.findIndex((e) => e["date_input"] == tmpArr[jj]) >= 0 ||
                tmpArr[jj] == data.date_input
              ) {
                continue;
              }
              let objTemp = {};
              objTemp["date_input"] = tmpArr[jj];
              objTemp[tag_id] = NaN;
              _tmpAbc.unshift(objTemp);
            }
            _tmpAbc.unshift(data);
          }

          tmpAbc.push(_tmpAbc);
        }
        //END-Đoạn này giúp thêm các object theo từng phút vào data lấy về từ database cho khớp với trục X( trục X theo từng phút, data đôi lúc không theo từng phút.)

        //Đoạn này giúp set data vào các phút rỗng, tùy giai đoạn mà data được set vào có thể là null, blank, hoặc bằng giá trị liền trước
        // selectedRows.forEach((row) => {
        //   let tagId = row.tag_id.replace(/\./g, "_");
        //   tmpAbc.forEach((e) => {

        //     for (let i = e.length-1; i > 0; i--) {
        //       let _e = e[i];
        //       let _e_ = e[i - 1];

        //        if (_e.hasOwnProperty(tagId)) {
        //         if (_e[tagId] == null && _e_[tagId] == null) {
        //             _e_[tagId] =null
        //             _e[tagId]=null
        //         }
        //        }
        //     }

        //   for (let i = 0; i < e.length-1; i++) {
        //       let _e = e[i];
        //       let _e_ = e[i + 1];
        //        if (_e.hasOwnProperty(tagId)) {
        //              // this.dateCheck(new Date(e[1]['date_input'],_e['date_input'])).date
        //         if (_e[tagId] != null && _e_[tagId] == null) {
        //           let from=new Date(moment(_e['date_input']).format("YYYY-MM-DD"))
        //           let to=new Date(moment(_e_['date_input']).format("YYYY-MM-DD"))
        //           const diffTime = Math.abs(from - to);
        //           const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        //             if(diffDays>=1){
        //             _e_[tagId] = NaN
        //             }else{
        //                _e_[tagId] = _e[tagId]
        //             }

        //         }

        //        }
        //     }

        //   });
        // });

        //END-Đoạn này giúp set data vào các phút rỗng, tùy giai đoạn mà data được set vào có thể là null, blank, hoặc bằng giá trị liền trước
        //Đoạn này giúp thêm data theo từng phút vào các ngày thiếu data của các giờ từ 00h00 trở đi( ví dụ data bắt đầu từ 8h00, tự động fill 00h,01,02....v.v.)
        let rawData = [];
        tmpAbc.forEach((e) => {
          let dateInput = new Date(e[0].date_input);
          // console.log(this.date_from)
          // console.log(e)
          let time = this.dateCheck(this.date_from, dateInput);
          let tag_id = Object.keys(e[0])[1];

          if (time.days > 0) {
            for (let g = 0; g < time.days; g++) {
              for (let i = 0; i < 24; i++) {
                for (let j = 0; j < 60; j++) {
                  let obj = {};
                  let hour = i < 10 ? "0" + i + ":" : i + ":";
                  let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                  obj["date_input"] =
                    this.date_from.getFullYear() +
                    "/" +
                    (this.date_from.getMonth() + 1) +
                    "/" +
                    (this.date_from.getDate() + g) +
                    " " +
                    hour +
                    minute;
                  obj[tag_id] = NaN;
                  e.push(obj);
                }
              }
            }
            if (time.hours > 0) {
              for (let i = 0; i < time.hours; i++) {
                for (let j = 0; j < 60; j++) {
                  let obj = {};
                  let hour = i < 10 ? "0" + i + ":" : i + ":";
                  let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                  obj["date_input"] =
                    dateInput.getFullYear() +
                    "/" +
                    (dateInput.getMonth() + 1) +
                    "/" +
                    dateInput.getDate() +
                    " " +
                    hour +
                    minute;
                  obj[tag_id] = NaN;
                  e.push(obj);
                }
              }
            }
            if (time.minutes > 0) {
              for (let j = 0; j < time.minutes; j++) {
                let obj = {};
                let hour =
                  dateInput.getHours() < 10
                    ? "0" + dateInput.getHours() + ":"
                    : dateInput.getHours() + ":";
                // console.log(hour)
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                obj["date_input"] =
                  dateInput.getFullYear() +
                  "/" +
                  (dateInput.getMonth() + 1) +
                  "/" +
                  dateInput.getDate() +
                  " " +
                  hour +
                  minute;
                obj[tag_id] = NaN;
                e.push(obj);
              }
            }
          } else {
            if (time.hours > 0) {
              for (let i = 0; i < time.hours; i++) {
                for (let j = 0; j < 60; j++) {
                  let obj = {};
                  let hour = i < 10 ? "0" + i + ":" : i + ":";
                  let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                  obj["date_input"] =
                    dateInput.getFullYear() +
                    "/" +
                    (dateInput.getMonth() + 1) +
                    "/" +
                    dateInput.getDate() +
                    " " +
                    hour +
                    minute;
                  obj[tag_id] = NaN;
                  e.push(obj);
                }
              }
            }
            if (time.minutes > 0) {
              for (let j = 0; j < time.minutes; j++) {
                let obj = {};
                let hour =
                  dateInput.getHours() < 10
                    ? "0" + dateInput.getHours() + ":"
                    : dateInput.getHours() + ":";
                // console.log(hour)
                let minute = j < 10 ? (j === 0 ? "00" : "0" + 1 * j) : 1 * j;
                obj["date_input"] =
                  dateInput.getFullYear() +
                  "/" +
                  (dateInput.getMonth() + 1) +
                  "/" +
                  dateInput.getDate() +
                  " " +
                  hour +
                  minute;
                obj[tag_id] = NaN;
                e.push(obj);
              }
            }
          }
          rawData.push(
            e.filter(
              (v, i, a) =>
                a.findIndex((v2) =>
                  ["date_input"].every((k) => v2[k] === v[k])
                ) === i
            )
          );
        });
        //END-Đoạn này giúp thêm data theo từng phút vào các ngày thiếu data của các giờ từ 00h00 trở đi( ví dụ data bắt đầu từ 8h00, tự động fill 00h,01,02....v.v.)
        //console.log(arr)

        //Đoạn này merge data trên thành một mảng, dùng để đưa vào chart
        var merged = [].concat.apply([], rawData);
        merged = _.orderBy(
          merged,
          [(obj) => new Date(obj.date_input)],
          ["asc"]
        );
        //END-Đoạn này merge data trên thành một mảng, dùng để đưa vào chart
        //console.log(merged)
        //Đoạn này tạo mảng data cho chức năng export all
        let tempExport = JSON.parse(JSON.stringify(merged));

        selectedRows.forEach((row) => {
          let tagId = row.tag_id.replace(/\./g, "_");
          let tagNm = row.tag_nm;

          tempExport.forEach((e) => {
            if (e[tagId] != null) {
              e[tagNm] = e[tagId];
              delete e[tagId];
            }
          });
        });
        let noneNullExportArr = [];
        tempExport.forEach(function (v, i) {
          if (
            // get all properties and check any of it's value is null
            Object.keys(v).some(function (k) {
              return v[k] == null || v[k] == undefined || v[k] == NaN;
            })
          ) {
          } else {
            noneNullExportArr.push(v);
          }
          //tempExport.splice(i,1)
        });
        this.exportAllData = noneNullExportArr.reduce((acc, val) => {
          const i = acc.findIndex((o) => o.date_input === val.date_input);
          if (i !== -1) {
            acc[i] = { ...acc[i], ...val };
            return acc;
          } else return acc.concat(val);
        }, []);

        //END-Đoạn này tạo mảng data cho chức năng export all

        //Đoạn này set giá trị cho trục X
        var labelArray = arr;
        //END-Đoạn này set giá trị cho trục X

        //Đoạn này xử lý data bước cuối trước khi đưa vào vẽ chart, tránh, giá trị là string, null, không đúng format...v.v
        // console.log(merged)
        //  console.log(arr)
        let dataForChart = [];
        let dataForChartChild = {};
        let temp = [];
        selectedRows.forEach((row) => {
          temp = [];
          dataForChartChild = {};
          let tagId = row.tag_id.replace(/\./g, "_");
          let tagNm = row.tag_nm;

          let color = "#3171D3";
          let color_trans = "transparent";
          if (row.colour !== null) {
            color = row.colour;
          }
          merged.forEach((chart_result) => {
            let otst = chart_result[tagId];

            if (otst != null && typeof otst === "string") {
              otst = otst.replace(/\"/g, "");
            }
            if (otst != null) {
              if (
                (parseFloat(otst) <= row.max && parseFloat(otst) >= row.min) ||
                otst == NaN
              ) {
                temp.push(parseFloat(otst));
              } else if ((row.max == 0 && row.min == 0) || otst == NaN) {
                temp.push(parseFloat(otst));
              } else {
                otst = NaN;
                temp.push(parseFloat(otst));
              }
            }

            // console.log(this._Max(temp.filter(x=>x!=NaN)))
            const skipped = (ctx, value) =>
              ctx.p0.skip || ctx.p1.skip ? value : undefined;
            const down = (ctx, value) =>
              ctx.p0.parsed.y > ctx.p1.parsed.y ? value : undefined;
            //END-Đoạn này xử lý data bước cuối trước khi đưa vào vẽ chart, tránh, giá trị là string, null, không đúng format...v.v
            (dataForChartChild.label = tagNm), //label hiển thị cho từng dòng line của chart
              (dataForChartChild.data = temp), //data của các line
              // (dataForChartChild.segment= {
              // borderColor: ctx => skipped(ctx, 'rgb(0,0,0,0.2)') || down(ctx, 'rgb(192,75,75)'),
              // borderDash: ctx => skipped(ctx, [6, 6]),
              // }),
              (dataForChartChild.spanGaps = true),
              (dataForChartChild.backgroundColor = color),
              (dataForChartChild.borderColor = color),
              (dataForChartChild.pointBackgroundColor = this.point?color:color_trans),
              (dataForChartChild.pointBorderColor = this.point?color:color_trans),
          
              (dataForChartChild.borderWidth = 1),
              (dataForChartChild.pointHoverRadius = 3),
              (dataForChartChild.pointHoverBackgroundColor = "#CA0A28"),
              (dataForChartChild.pointRadius = 1.5),
              (dataForChartChild.yAxisID = "y");
          });

          dataForChart.push(dataForChartChild);
          // console.log(dataForChart);
        });
        let finalObj = {};
        finalObj.title = "";
        finalObj.labels = labelArray; //gán data cho trục X
        finalObj.datasets = dataForChart; //gán data cho chart để vẽ
        finalObj.scales = {
          x: {
            // type: "time",
            // time: {
            //   tooltipFormat: "dd-MM-yyyy HH:mm:ss",
            //   unit: "hour",
            //   unitStepSize: 1,
            //   displayFormats: {
            //     millisecond: "MM-YYYY",
            //     second: "MM-YYYY",
            //     minute: "MM-YYYY",
            //     hour: "dd-MM-yyyy HH:mm:ss",
            //     day: "dd/MM/YYYY",
            //     week: "MM-YYYY",
            //     month: "MM/YYYY",
            //     quarter: "MM-YYYY",
            //     year: "MM-YYYY",
            //   },
            // },
            //  adapters: {
            //   date: {
            //     locale: enUS,
            //   },
            // },
          },
          y: {
            title: {
              display: false,
              // text: "Value",
            },
            position: "left",
            type: "linear",
            scaleLabel: {
              display: true,
              labelString: "",
              beginAtZero: true,
            },
            //min: 0,
            //max: 100,
            ticks: {
              stepSize: this.chartStepSize,
              callback: function (value, index, values) {
                return value.toLocaleString();
              },
            },
          },
        };
        //  finalObj.xAxes={
        //    autoSkip: false,
        // type: 'time',
        //     time: {
        //   tooltipFormat:'DD/MM/YYYY H:mm:ss',
        //     unit: 'hour',
        //     unitStepSize: 1,
        //     displayFormats: {
        //    'millisecond': 'MM-YYYY',
        //    'second': 'MM-YYYY',
        //    'minute': 'MM-YYYY',
        //    'hour': 'DD/MM/YYYY H:m:s',
        //    'day': 'DD/MM/YYYY',
        //    'week': 'MM-YYYY',
        //    'month': 'MM/YYYY',
        //    'quarter': 'MM-YYYY',
        //    'year': 'MM-YYYY',
        // }}
        // }
        //    finalObj.xAxes =  [{
        //   type: 'time',
        //   autoSkip: false,
        //   time: {
        //     tooltipFormat:'DD/MM/YYYY H:mm:ss',
        //       unit: 'hour',
        //       unitStepSize: 1,
        //       displayFormats: {
        //      'millisecond': 'MM-YYYY',
        //      'second': 'MM-YYYY',
        //      'minute': 'MM-YYYY',
        //      'hour': 'DD/MM/YYYY H:m:s',
        //      'day': 'DD/MM/YYYY',
        //      'week': 'MM-YYYY',
        //      'month': 'MM/YYYY',
        //      'quarter': 'MM-YYYY',
        //      'year': 'MM-YYYY',
        //   }
        //   },
        //   ticks: {
        //        autoSkip: false,
        //       //  maxRotation: 90,
        //       //  minRotation: 90
        //    },
        //   scaleLabel: {
        //     display: true
        //   },
        // }]
        // finalObj.yAxes={
        //     title: {
        //         display: false,
        //        // text: "Value",
        //       },
        //       position: "left",
        //       //min: 0,
        //       //max: 100,
        //       ticks: {
        //         stepSize: this.chartStepSize,
        //         callback: function (value, index, values) {
        //          return value.toLocaleString();
        //        },
        //       },
        // }
        // finalObj.yAxes = [
        //   {
        //     display: true,
        //     position: "left",
        //     type: "linear",
        //     scaleLabel: {
        //       display: true,
        //       labelString: "",
        //       beginAtZero: true,
        //     },
        //     id: "y",
        //     ticks: {
        //        //min: 613,
        //       // max: 718,
        //       // forces step size to be 5 units
        //       stepSize: this.chartStepSize ,// <----- This prop sets the stepSize
        //      // precision: 0,
        //       callback: function (value, index, values) {
        //         return value.toLocaleString();
        //       },
        //     },
        //   },
        // ];
        this.reNewData = finalObj;
        this.data = { ...finalObj }; //bung lụa
      }
    },

    async onGridSelectionChanged(data, type) {
      this.selectedRows = data;
      //	console.log(data)
    },
    cellClick(data) {
      //console.log(data.data.step_size)
      let selectedData = data.data;
      this.chartStepSize = data.data.step_size;
      this.group_id = selectedData.group_id;
      this.$refs.baseTabsRefs.changeTabsDynamically(1);
      setTimeout(() => {
        this.$refs.grdTaglists.loadData();
      }, 50);
    },
    onSearch() {
      this.$refs.baseTabsRefs.changeTabsDynamically(0);
      this.$refs.grdTags.loadData();
    },
    onSearchTag() {
      this.$refs.grdTaglists.loadData();
    },
    async getMachine() {
      const machineInfo = await this._callProcedure(
        "mes_sel_meca020_select_machine",
        [1]
      );
      //const machineInfo = await this._getCommonCode("MTYPE");
      // console.log(machineInfo)
      this.line_list = machineInfo;
      this.selected_line = machineInfo[0].CODE;
    },
    changedFromDate(obj) {
      let date_from = "";
      if (obj.value == undefined) {
        date_from = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_from = moment(obj.value).format("YYYYMMDDHHmmss");
      }

      this.dt_from = date_from;
    },
    changedToDate(obj) {
      let date_to = "";
      if (obj.value == undefined) {
        date_to = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_to = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.dt_to = date_to;
    },
    tabChanged(val) {
      this.selectedTab = val.tab.$attrs.tabname;
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
<style>
</style>