<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
    <v-row cols="12" class="tabs-class">
      <v-col cols="12">
        <DxTabs
          :data-source="longtabs"
          :width="300"
          :selected-index.sync="selectedIndex"
        />
      </v-col>
    </v-row>
    <v-row
      cols="12"
      sm="12"
      md="12"
      lg="12"
      justify="space-between"
      class="px-2"
    >
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-select
          v-model="lstCompany"
          :items="itemCompany"
          :label="$t('company')"
          item-text="NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-select
          v-model="lstInsType"
          :items="itemInsType"
          :label="$t('inspection_type')"
          item-text="NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-row cols="12" sm="12" md="12" lg="12">
          <v-col cols="6" sm="6" md="6" lg="6" v-if="selectedIndex == 2">
            <v-select
              dense
              v-model="lstFromWeek"
              :items="itemFromWeek"
              :label="$t('from_week')"
              item-text="NM"
              item-value="PK"
              persistent-hint
              :disabled="isProcessing"
            ></v-select>
          </v-col>
          <v-col>
            <DateControl
              :label="$t('from')"
              @returnValue="txtFrom = $event"
              :type="date_type"
              :disabled="isProcessing"
              v-if="selectedIndex != 3"
            ></DateControl>
            <DatePicker
              :label="$t('from')"
              @returnValue="txtFrom = $event"
              :disabled="isProcessing"
              v-if="selectedIndex == 3"
            ></DatePicker>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-row cols="12" sm="12" md="12" lg="12">
          <v-col cols="6" sm="6" md="6" lg="6" v-if="selectedIndex == 2">
            <v-select
              dense
              v-model="lstToWeek"
              :items="itemToWeek"
              :label="$t('to_week')"
              item-text="NM"
              item-value="PK"
              persistent-hint
              :disabled="isProcessing"
            ></v-select>
          </v-col>
          <v-col>
            <DateControl
              :label="$t('to')"
              @returnValue="txtTo = $event"
              :type="date_type"
              :disabled="isProcessing"
              v-if="selectedIndex != 3"
            ></DateControl>
            <DatePicker
              :label="$t('to')"
              @returnValue="txtTo = $event"
              :disabled="isProcessing"
              v-if="selectedIndex == 3"
            ></DatePicker>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-row>
          <v-col cols="6" sm="6" md="6" lg="6">
            <v-btn
              icon
              tile
              :color="currentTheme"
              :disabled="isProcessing"
              @click="onSearch"
            >
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="6" sm="6" md="6" lg="6">
            <v-btn
              icon
              tile
              :color="currentTheme"
              :disabled="isProcessing"
              @click="onSettings"
            >
              <v-icon>mdi-wrench</v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <v-row justify="end" cols="12" v-show="show_setting == true">
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn
            icon
            tile
            v-on="on"
            :color="currentTheme"
            :disabled="isProcessing"
            @click="saveFunction"
          >
            <v-icon>mdi-content-save-all</v-icon>
          </v-btn>
        </template>
        <span>{{ $t("save") }}</span>
      </v-tooltip>
    </v-row>

    <v-row cols="12" v-show="show_setting == true">
      <v-col cols="12">
        <DataGridView
          ref="gridCompany"
          :header="[
            {
              dataField: 'COMPANY_ID',
              caption: this.$t('company_id'),
              width: '100',
              allowEditing: false,
            },
            {
              dataField: 'COMPANY_NM',
              caption: this.$t('company_nm'),
              allowEditing: false,
            },
            {
              dataField: 'STANDARD_RATE',
              caption: this.$t('standard_rate'),
              allowEditing: true,
            },
          ]"
          sel_procedure="lg_sel_9620100_M2"
          upd_procedure="lg_upd_9620100_M2"
          :filter_paras="[this.lstCompany]"
          :update_paras="['PK', 'STANDARD_RATE']"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"
          @setDataSource="onSetData"
          :max_height="windowHeight * 0.15"
        />
      </v-col>
    </v-row>

    <!-- :filter_paras="[this.lstCompany, this.selectedIndex,this.lstFromWeek, this.lstToWeek, this.txtFrom, this.txtTo]" -->
    <v-row cols="12">
      <v-col cols="12">
        <DataGridView
          ref="gridWeek"
          :header="headerWeek"
          sel_procedure="lg_sel_9620100_M1"
          select_mode="No"
          :filter_paras="[
            this.lstCompany,
            this.lstInsType,
            this.selectedIndex,
            this.lstFromWeek,
            this.lstToWeek,
            this.txtFrom,
            this.txtTo,
          ]"
          :is_allow_paste="false"
          row_to_col_header="TITLE"
          @is_process="isProcessing = $event"
          :max_height="windowHeight * 0.15"
        />
      </v-col>
    </v-row>
    <v-row cols="12">
      <v-col cols="12">
        <DataGridView
          ref="gridMonth"
          :header="headerMonth"
          sel_procedure="lg_sel_9620100_M1"
          select_mode="No"
          :filter_paras="[
            this.lstCompany,
            this.lstInsType,
            this.selectedIndex,
            this.lstFromWeek,
            this.lstToWeek,
            this.txtFrom,
            this.txtTo,
          ]"
          :is_allow_paste="false"
          row_to_col_header="TITLE"
          @is_process="isProcessing = $event"
          :max_height="windowHeight * 0.15"
        />
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import DateControl from "@/components/control/DateControl";
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import DxTabs from "devextreme-vue/tabs";
import moment from "moment";

export default {
  layout: "default",
  components: {
    DateControl,
    DatePicker,
    DataGridView,
    DxTabs,
  },

  data: () => ({
    lstCompany: null,
    itemCompany: [],
    lstInsType: null,
    itemInsType: [],

    selectedIndex: 0,
    date_type: "years",
    lstFromWeek: null,
    itemFromWeek: [],
    lstToWeek: null,
    itemToWeek: [],
    txtFrom: null,
    txtTo: null,
    headerMonth: null,
    headerWeek: null,

    lstSpecGrp: [],
    selectedRowKeys: null,
    lstSpec: [],
    masterPK: null,

    ercentage_company: 50,
    show_setting: false,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    longtabs() {
      return [
        {
          id: 0,
          text: this.$t("yearly"),
        },
        {
          id: 1,
          text: this.$t("monthly"),
        },
        {
          id: 2,
          text: this.$t("weekly"),
        },
        {
          id: 3,
          text: this.$t("daily"),
        },
      ];
    },
  },

  created() {
    this.lstCompany = this.user.TCO_COMPANY_PK;
  },
  mounted() {
    this.onFirstCall();
  },
  watch: {
    txtYear(val) {},
    selectedIndex(val) {
      switch (val) {
        case 0:
          this.date_type = "years";
          break;
        case 1:
          this.date_type = "months";
          break;
        case 2:
          this.date_type = "years";
          let strWeek = this.$t("week");

          var numWeek = this.getISOWeeks(this.txtFrom);
          for (var i = 1; i < numWeek + 1; i++) {
            let fieldName = strWeek + " " + i;

            let o = {
              PK: i,
              NM: fieldName,
            };
            this.itemFromWeek.push(o);
          }
          var numWeek = this.getISOWeeks(this.txtTo);
          for (var i = 1; i < numWeek + 1; i++) {
            let fieldName = strWeek + " " + i;

            let o = {
              PK: i,
              NM: fieldName,
            };
            this.itemToWeek.push(o);
          }
          break;
        case 3:
          this.date_type = "";
          break;
      }
    },
    // txtFrom(val) {
    //   console.log(val);
    // },
    // txtTo(val) {
    //  // console.log(val);
    // },
  },

  methods: {
    async onFirstCall() {
      try {
        this.itemCompany = await this._getCompanyByUser(this.user.PK);

        if (this.itemCompany.length > 0) {
          this.lstCompany = this.itemCompany[0].PK;
        }

        const dso = {
          type: "list",
          selpro: "lg_sel_9620100_ins_type",
        };
        const result = await this._dsoCall(dso, "select", false);
        if (result) {
          this.itemInsType = result;
        } else {
          this.itemInsType = [];
        }
        this.itemInsType.push({ PK: 0, NM: this.$t("select_all") });
        this.lstInsType = 0;

        this.$refs.gridCompany.loadData();
      } catch (e) {
        this.showNotification(
          "danger",
          this.$t("error_occurs", "common"),
          e.message
        );
      } finally {
      }
    },
    onSearch() {
      this.processHeader();
    },
    onSettings() {
      this.show_setting = !this.show_setting;
      if (this.show_setting) {
        this.$refs.gridCompany.loadData();
      }
    },
    saveFunction() {
      this.$refs.gridCompany.saveData();
    },

    onSetData() {
      let self = this;
      self.ercentage_company = 50;
      if (this.$refs.gridCompany.getDataSource()) {
        this.$refs.gridCompany.getDataSource().forEach((element) => {
          if (element.PK == self.lstCompany) {
            self.ercentage_company = element.STANDARD_RATE;
            return;
          }
        });
      }
    },

    processHeader() {
      let header = [
        {
          dataField: "TITLE",
          caption: "",
          width: "100",
          allowEditing: false,
        },
      ];
      let header2 = [
        {
          dataField: "TITLE",
          caption: "",
          width: "100",
          allowEditing: false,
        },
      ];

      switch (this.selectedIndex) {
        case 0:
          let formYear = this.txtFrom <= this.txtTo ? this.txtFrom : this.txtTo;
          let toYear = this.txtFrom <= this.txtTo ? this.txtTo : this.txtFrom;
          for (var i = formYear; i <= toYear; i++) {
            let fieldCaption = i;
            let fieldName = "" + fieldCaption;

            header.push(this.createObj1(fieldName, fieldCaption));

            header2.push(this.createObj2(fieldName, fieldCaption));
          }
          header.push(this.createObj1("AVERAGE", this.$t("average")));
          header2.push(this.createObj2("AVERAGE", this.$t("average")));

          this.headerMonth = header;
          this.headerWeek = header2;
          break;
        case 1:
          //this.date_type = "months";
          let formYear1 =
            this.txtFrom <= this.txtTo ? this.txtFrom : this.txtTo;
          let toYear1 = this.txtFrom <= this.txtTo ? this.txtTo : this.txtFrom;

          var fy = formYear1.substring(0, 4);
          var ty = toYear1.substring(0, 4);

          var fm = formYear1.substring(4, 6);
          var tm = toYear1.substring(4, 6);

          if (fy === ty) {
            for (var i = fm; i <= tm; i++) {
              var iInt = parseInt(i);
              let fieldCaption = ty + "-" + (iInt < 10 ? "0" + iInt : iInt);
              let fieldName = ty + "" + (iInt < 10 ? "0" + iInt : iInt);
              header.push(this.createObj1(fieldName, fieldCaption));

              header2.push(this.createObj2(fieldName, fieldCaption));
            }
          } else {
            for (var i = fm; i <= 12; i++) {
              var iInt = parseInt(i);
              let fieldCaption = ty + "-" + (iInt < 10 ? "0" + iInt : iInt);
              let fieldName = ty + "" + (iInt < 10 ? "0" + iInt : iInt);
              header.push(this.createObj1(fieldName, fieldCaption));

              header2.push(this.createObj2(fieldName, fieldCaption));
            }

            for (var i = fy + 1; i < ty; i++) {
              for (var j = 1; j <= 12; j++) {
                var iInt = parseInt(j);
                let fieldCaption = i + "-" + (iInt < 10 ? "0" + iInt : iInt);
                let fieldName = i + "" + (iInt < 10 ? "0" + iInt : iInt);
                header.push(this.createObj1(fieldName, fieldCaption));

                header2.push(this.createObj2(fieldName, fieldCaption));
              }
            }

            for (var i = 1; i <= tm; i++) {
              var iInt = parseInt(i);
              let fieldCaption = ty + "-" + (iInt < 10 ? "0" + iInt : iInt);
              let fieldName = ty + "" + (iInt < 10 ? "0" + iInt : iInt);
              header.push(this.createObj1(fieldName, fieldCaption));

              header2.push(this.createObj2(fieldName, fieldCaption));
            }
          }

          header.push(this.createObj1("AVERAGE", this.$t("average")));
          header2.push(this.createObj2("AVERAGE", this.$t("average")));

          this.headerMonth = header;
          this.headerWeek = header2;

          break;
        case 2:
          if (!this.lstFromWeek || !this.lstToWeek) return;
          let formYear2 =
            this.txtFrom <= this.txtTo ? this.txtFrom : this.txtTo;
          let toYear2 = this.txtFrom <= this.txtTo ? this.txtTo : this.txtFrom;

          if (formYear2 == toYear2) {
            for (var i = this.lstFromWeek; i <= this.lstToWeek; i++) {
              var iInt = parseInt(i);
              let fieldCaption =
                formYear2 + "-W" + (iInt < 10 ? "0" + iInt : iInt);
              let fieldName = formYear2 + "-" + (iInt < 10 ? "0" + iInt : iInt);
              header.push(this.createObj1(fieldName, fieldCaption));

              header2.push(this.createObj2(fieldName, fieldCaption));
            }
          } else {
            for (
              var i = this.lstFromWeek;
              i <= this.getISOWeeks(formYear2);
              i++
            ) {
              var iInt = parseInt(i);
              let fieldCaption =
                formYear2 + "-W" + (iInt < 10 ? "0" + iInt : iInt);
              let fieldName = formYear2 + "-" + (iInt < 10 ? "0" + iInt : iInt);
              header.push(this.createObj1(fieldName, fieldCaption));

              header2.push(this.createObj2(fieldName, fieldCaption));
            }

            for (var i = formYear2 + 1; i < toYear2; i++) {
              for (var j = 1; j <= this.getISOWeeks(i); j++) {
                var iInt = parseInt(j);
                let fieldCaption = i + "-W" + (iInt < 10 ? "0" + iInt : iInt);
                let fieldName = i + "-" + (iInt < 10 ? "0" + iInt : iInt);
                header.push(this.createObj1(fieldName, fieldCaption));

                header2.push(this.createObj2(fieldName, fieldCaption));
              }
            }

            for (var i = 1; i <= this.lstToWeek; i++) {
              var iInt = parseInt(i);
              let fieldCaption =
                toYear2 + "-W" + (iInt < 10 ? "0" + iInt : iInt);
              let fieldName = toYear2 + "-" + (iInt < 10 ? "0" + iInt : iInt);
              header.push(this.createObj1(fieldName, fieldCaption));

              header2.push(this.createObj2(fieldName, fieldCaption));
            }
          }

          header.push(this.createObj1("AVERAGE", this.$t("average")));
          header2.push(this.createObj2("AVERAGE", this.$t("average")));

          this.headerMonth = header;
          this.headerWeek = header2;
          break;
        case 3:
          var f3 =
            this.txtFrom.substring(0, 4) +
            "/" +
            this.txtFrom.substring(4, 6) +
            "/" +
            this.txtFrom.substring(6, 8);
          var t3 =
            this.txtTo.substring(0, 4) +
            "/" +
            this.txtTo.substring(4, 6) +
            "/" +
            this.txtTo.substring(6, 8);

          var d1 = new Date(f3);
          var d2 = new Date(t3);
          const oneDay = 24 * 60 * 60 * 1000;
          var diffDays = Math.round(Math.abs((d2 - d1) / oneDay));
          for (var i = 0; i <= diffDays; i++) {
            d1.setDate(d1.getDate() + 1);
            var dstr = this.formatDate(d1);
            let fieldCaption = this.formatDate2(d1);

            header.push(this.createObj1(dstr, fieldCaption));

            header2.push(this.createObj2(dstr, fieldCaption));
          }

          header.push(this.createObj1("AVERAGE", this.$t("average")));
          header2.push(this.createObj2("AVERAGE", this.$t("average")));

          this.headerMonth = header;
          this.headerWeek = header2;
          break;
      }

      // this.headerWeek = [
      //   {
      //     dataField: "TITLE",
      //     caption: this.txtYear,
      //     width: "30",
      //     allowEditing: false,
      //   },
      // ];
      // var numWeek = this.getISOWeeks(this.txtYear);
      // for (var i = 1; i < numWeek + 1; i++) {
      //   let fieldCaption = i < 10 ? "0" + i : i;
      //   let fieldName = "COL_" + fieldCaption;

      //   let o = {
      //     dataField: fieldName,
      //     caption: fieldCaption,
      //     allowEditing: false,
      //     dataType: "html",
      //     width: "50",
      //   };
      //   this.headerWeek.push(o);
      // }

      this.$refs.gridMonth.loadData();
      this.$refs.gridWeek.loadData();
    },
    formatDate(date) {
      var d = new Date(date - 1),
        month = "" + (d.getMonth() + 1),
        day = "" + d.getDate(),
        year = d.getFullYear();

      if (month.length < 2) month = "0" + month;
      if (day.length < 2) day = "0" + day;

      return [year, month, day].join("");
    },
    formatDate2(date) {
      var d = new Date(date - 1),
        month = "" + (d.getMonth() + 1),
        day = "" + d.getDate(),
        year = d.getFullYear();

      if (month.length < 2) month = "0" + month;
      if (day.length < 2) day = "0" + day;

      return [day, month, year].join("/");
    },
    getISOWeeks(y) {
      var d, isLeap;

      d = new Date(y, 0, 1);
      isLeap = new Date(y, 1, 29).getMonth() === 1;
      return d.getDay() === 4 || (isLeap && d.getDay() === 3) ? 53 : 52;
    },

    createObj1(fieldName, fieldCaption) {
      let seft = this;
      let o = {
        dataField: fieldName,
        caption: fieldCaption,
        allowEditing: false,
        width: "100",
        color: function (val) {
          if (val > seft.ercentage_company) {
            return "BLUE";
          } else {
            return "RED";
          }
        },
        customizeText: function (cellInfo, self) {
          if (cellInfo.value == null || cellInfo.value === "") {
            return "";
          }
          return cellInfo.value + "%";
        },
        alignment: "center",
      };
      return o;
    },
    createObj2(fieldName, fieldCaption) {
      let seft = this;
      let o2 = {
        dataField: fieldName,
        caption: fieldCaption,
        allowEditing: false,
        width: "100",
        color: function (val) {
          if (val > seft.ercentage_company) {
            return "BLUE";
          } else {
            return "RED";
          }
        },
        customizeText: function (cellInfo, self) {
          if (cellInfo.value == null || cellInfo.value === "") {
            return "";
          }
          if (cellInfo.value > seft.ercentage_company) {
            return "O";
          } else {
            return "X";
          }
        },
        alignment: "center",
      };
      return o2;
    },
  },
};
</script> 
<style scoped>
.tabs-class {
  border-bottom: 1px solid #1c6ea4;
}
.tabs-class div {
  padding-bottom: 0px;
}
</style>
