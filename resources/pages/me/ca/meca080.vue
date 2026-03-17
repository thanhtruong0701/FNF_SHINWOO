<template>
  <div>
    <GwGridLayout dense colsPerRow="1">
      <!-- Clock -->
      <DigitalClock size="x-small" textColor="red" class="text--darken-1" />
      <!-- Dashboard 1 -->
      <GwFlexBox justify="space-between">
        <GwDashboardCard color="grey darken-1" outlined :width="dashboardCardWidth">
          <template #leftInfo>
            <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t('total_employee') }}</span>
          </template> 
          <template #rightInfo>
            <span class="font-weight-bold text-xl-h5 text-body-1 text-uppercase">{{totalEmployee}}</span>
          </template>
        </GwDashboardCard>
        
        <GwDashboardCard color="success" outlined :width="dashboardCardWidth">
          <template #leftInfo>
            <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t('attendance') }}</span>
          </template> 
          <template #rightInfo>
            <span class="font-weight-bold text-xl-h5 text-body-1 text-uppercase">{{totalAttendance}}</span>
          </template>
        </GwDashboardCard>      

        <GwDashboardCard color="error" outlined :width="dashboardCardWidth">
          <template #leftInfo>
            <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t('absence') }}</span>
          </template> 
          <template #rightInfo>
            <span class="font-weight-bold text-xl-h5 text-body-1 text-uppercase">{{totalAbsence}}</span>
          </template>
        </GwDashboardCard>

        <GwDashboardCard color="yellow darken-2" outlined :width="dashboardCardWidth">
          <template #leftInfo>
            <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase black--text">{{ $t('late') }}</span>
          </template> 
          <template #rightInfo>
            <span class="font-weight-bold text-xl-h5 text-body-1 text-uppercase black--text">{{totalLate}}</span>
          </template>
        </GwDashboardCard>

        <GwDashboardCard color="orange darken-1" outlined :width="dashboardCardWidth" @onClick="openChangeLineChargerDialog">
          <template #leftInfo>
            <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t('change_line_pic') }}</span>
          </template> 
          <template #rightInfo>
            <span class="font-weight-bold text-xl-h5 text-body-1 text-uppercase">{{totalChangeLinePIC}}</span>
          </template>
        </GwDashboardCard>
      </GwFlexBox>
      <!-- Dashboard 2 -->
      <GwFlexBox justify="space-between">
        <GwDashboardCard v-for="item in lineGrpList" :key="item.id" outlined :color="selectedLineGrp === item ? currentTheme :'grey darken-1'" :width="dashboardCardWidth" @onClick="loadEmpByLineGrp(item)">
          <template #leftInfo>
            <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t(item) }}</span>
          </template> 
          <template #rightInfo>
            <span class="font-weight-bold text-xl-h5 text-body-1 text-uppercase">{{ renderCountTotal(item) }}</span>
          </template>
        </GwDashboardCard>
      </GwFlexBox>
      <!-- Latest -->      
      <GwGridLayout child dense flat align="stretch" containerClass="py-0 px-1" :percentHeight="breakpoint.isDesktop ? 25 : 30" :visible="selectedLineGrp === ''">
        <GwDashboardCard color="blue darken-1" flat shaped :colspan="breakpoint.isDesktop ? 1 : 12">
          <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t('latest') }}</span>
        </GwDashboardCard>
        <BaseWrapper :colspan="breakpoint.isDesktop ? 11 : 12">
          <GwSlideGroup show-arrows="always" :items="latestList" :itemsPerRow="8" @callBackItemWidthHeight="slideItemWidth.latest = $event.width">
            <template #item="{item, toggle}">
              <v-card
                outlined class="d-flex flex-column align-center pa-1 mx-1"                
                :color="`latest-${item.PK}` === selectedEmp._key ? 'error' :''" 
                :dark="`latest-${item.PK}` === selectedEmp._key"
                :width="slideItemWidth.latest" 
                @click="toggle; selectEmp('latest', item)"
              >
                <span class="font-weight-bold text-body-2 text-center text-truncate">{{ item.LINE_NAME }}</span>              
                <GwAvatar :size="80" :src="item.PICTURE" />
                <GwFlexBox class="flex-column text-caption">
                  <span>ID: {{ item.EMP_ID }}</span>
                  <span>{{ item.FULL_NAME }}</span>
                  <span>IN: {{ item.FR_DATE }}</span>
                  <span>OUT: {{ item.TO_DATE }}</span>
                </GwFlexBox>
              </v-card>
            </template>
          </GwSlideGroup>
        </BaseWrapper>
      </GwGridLayout>
      <!-- Day Shift -->
      <GwGridLayout child dense flat align="stretch" containerClass="py-0 px-1" :percentHeight="breakpoint.isDesktop ? 25 : 30" :visible="selectedLineGrp === ''">
        <GwDashboardCard color="blue lighten-1" flat shaped :colspan="breakpoint.isDesktop ? 1 : 12">
          <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t('day_shift') }}</span>
        </GwDashboardCard>
        <BaseWrapper :colspan="breakpoint.isDesktop ? 11 : 12">
          <GwSlideGroup :items="dayShiftList" :itemsPerRow="8" :page="currentPage.dayShift" @callBackItemWidthHeight="slideItemWidth.dayShift = $event.width" @updatePage="updatePage('D', $event)">
            <template #item="{item, toggle}">
              <v-card
                outlined class="d-flex flex-column align-center pa-1 mx-1"
                :color="`dayShift-${item.PK}` === selectedEmp._key ? 'error' :''" 
                :dark="`dayShift-${item.PK}` === selectedEmp._key"
                :width="slideItemWidth.dayShift"
                @click="toggle; selectEmp('dayShift', item)"
              >
                <span class="font-weight-bold text-body-2 text-center text-truncate">{{ item.LINE_NAME }}</span>              
                <GwAvatar :size="80" :src="item.PICTURE" />
                <GwFlexBox class="flex-column text-caption">
                  <span>ID: {{ item.EMP_ID }}</span>
                  <span>{{ item.FULL_NAME }}</span>
                  <span>IN: {{ item.FR_DATE }}</span>
                  <span>OUT: {{ item.TO_DATE }}</span>
                </GwFlexBox>
              </v-card>
            </template>
          </GwSlideGroup>
        </BaseWrapper>
      </GwGridLayout>
      <!-- Night Shift -->
      <GwGridLayout child dense flat align="stretch" containerClass="py-0 px-1" :percentHeight="breakpoint.isDesktop ? 25 : 30" :visible="selectedLineGrp === ''">
        <GwDashboardCard color="grey darken-1" flat shaped :colspan="breakpoint.isDesktop ? 1 : 12">
          <span class="font-weight-bold text-xl-h6 text-body-2 text-uppercase">{{ $t('night_shift') }}</span>
        </GwDashboardCard>
        <BaseWrapper :colspan="breakpoint.isDesktop ? 11 : 12">
          <GwSlideGroup :items="nightShiftList" :itemsPerRow="8" :page="currentPage.nightShift" @callBackItemWidthHeight="slideItemWidth.nightShift = $event.width" @updatePage="updatePage('N', $event)">
            <template #item="{item, toggle}">
              <v-card
                outlined
                class="d-flex flex-column align-center pa-1 mx-1"                
                :color="`nightShift-${item.PK}` === selectedEmp._key ? 'error' :''" 
                :dark="`nightShift-${item.PK}` === selectedEmp._key"
                :width="slideItemWidth.nightShift"
                @click="toggle; selectEmp('nightShift', item)"
              >
                <span class="font-weight-bold text-body-2 text-center text-truncate">{{ item.LINE_NAME }}</span>              
                <GwAvatar :size="80" :src="item.PICTURE" />
                <GwFlexBox class="flex-column text-caption">
                  <span>ID: {{ item.EMP_ID }}</span>
                  <span>{{ item.FULL_NAME }}</span>
                  <span>IN: {{ item.FR_DATE }}</span>
                  <span>OUT: {{ item.TO_DATE }}</span>
                </GwFlexBox>
              </v-card>
            </template>
          </GwSlideGroup>
        </BaseWrapper>
      </GwGridLayout>
      <GwGridLayout child dense flat align="start" containerClass="py-0 px-1" :percentHeight="breakpoint.isDesktop ? 75 : 90" :visible="selectedLineGrp !== ''" @callBackHeight="layoutHeight = $event">
        <keep-alive>
          <component :is="selectedLineGrp" :height="_calculateHeight(layoutHeight,98)" />
        </keep-alive>
      </GwGridLayout>
    </GwGridLayout>
    <ChangeLineChargerDialog ref="changeLineChargerDialogRefs" :info="selectedEmp" :absentTypeList="absentTypeList" @onClose="onCloseChangeLineChargerDialog" />
  </div>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    DigitalClock: () => import("@/components/part/11/DigitalClock"),
    ChangeLineChargerDialog: () => import("@/components/part/me/ca/meca080/ChangeLineChargerDialog"),
    casting: () => import("@/components/part/me/ca/meca080/casting"),
    trimming: () => import("@/components/part/me/ca/meca080/trimming"),
    shot_barrel: () => import("@/components/part/me/ca/meca080/shot_barrel"),
    deburring: () => import("@/components/part/me/ca/meca080/deburring"),
    packing: () => import("@/components/part/me/ca/meca080/packing")
  },

  data: () => ({
    isMaximized: false,
    totalEmployee: 0,
    totalAttendance: 0,
    totalAbsence: 0,
    totalLate: 0,
    totalChangeLinePIC: 0,   
    lineGrpList: [ "casting", "trimming", "shot_barrel", "deburring", "packing" ],
    dashboardsPerRow: 5,
    slideItemWidth: {
      latest: 200,
      dayShift: 200,
      nightShift: 200
    },
    latestList: [],
    dayShiftList: [],
    nightShiftList: [],
    currentPage: {
      dayShift: 1,
      nightShift: 1
    },
    countTotal: {},
    selectedEmp: {},
    changeLineChargerDialogIsShow: false,
    absentTypeList: [],
    selectedLineGrp: "",
    layoutHeight: 0
  }),

  async created() {
    await this.getData();
    this.absentTypeList = [...await this._getCommonCode("HR0003")];
  },

  computed: {
    dashboardCardWidth() {
      return this.breakpoint.isDesktop ? `${Math.floor(100/this.dashboardsPerRow)-1}%` : '100%';
    },
    dayShiftPageInfo() {
      if(this.dayShiftList.length) {
        return {
          pageNum: this.dayShiftList[this.dayShiftList.length - 1].PAGE_NUM,
          totalPage: this.dayShiftList[this.dayShiftList.length - 1].TOTAL_PAGE
        }
      }
    },
    nightShiftPageInfo() {
      if(this.nightShiftList.length) {
        return {
          pageNum: this.nightShiftList[this.nightShiftList.length - 1].PAGE_NUM,
          totalPage: this.nightShiftList[this.nightShiftList.length - 1].TOTAL_PAGE
        }
      }
    }
  },  

  methods: {
    maximizeScreen() {
      this.isMaximized = !this.isMaximized;
      if (this.isMaximized) {
        this.$nuxt.$emit("changeLayout", "monitoring");
      } else {
        this.$nuxt.$emit("changeLayout", "default");
      }
    },

    async getData() {
      await this.getTotal()
      await this.getLatestList();
      this.dayShiftList = [];
      await this.getDayShiftList(1);
      this.nightShiftList = [];
      await this.getNightShiftList(1);
      this.selectedEmp = {};
    },

    async updatePage(shiftType, { updateType, newPage, prevPage }) {
      if(shiftType === "D") {
        if(prevPage > this.dayShiftPageInfo.pageNum) return;
        this.currentPage.dayShift = newPage;
        if(updateType === "next") {
          if(this.currentPage.dayShift <= this.dayShiftPageInfo.pageNum) return;
          await this.getDayShiftList(newPage);
        }
      } else {
        if(prevPage > this.nightShiftList.pageNum) return;
        this.currentPage.nightShift = newPage;
        if(updateType === "next") {
          if(this.currentPage.nightShift <= this.nightShiftPageInfo.pageNum) return;
          await this.getNightShiftList(newPage)
        }
      }
    },

    async getTotal() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_MECA080_COUNT_NOCACHE"        
      };
      const res = await this._dsoCall(dso, "select", false);
      this.countTotal = {...res[0]};
    },

    renderCountTotal(lineGrp) {
      switch (lineGrp) {
        case "casting":
          return Object.keys(this.countTotal).length === 0 ? 0 : this.countTotal.CASTING;
        case "trimming":
          return Object.keys(this.countTotal).length === 0 ? 0 : this.countTotal.TRIMMING;
        case "shot_barrel":
          return Object.keys(this.countTotal).length === 0 ? 0 : (this.countTotal.SHOT + this.countTotal.BARREL);
        case "deburring":
          return Object.keys(this.countTotal).length === 0 ? 0 : this.countTotal.DEBURRING;
        case "packing":
          return Object.keys(this.countTotal).length === 0 ? 0 : this.countTotal.PACKING;
        default:
          break;
      }
    },

    async getLatestList() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_MECA080_NOCACHE",
        para: ["L", 1]
      };
      this.latestList = await this._dsoCall(dso, "select", false);      
    },

    async getDayShiftList(pageNum) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_MECA080_NOCACHE",
        para: ["D", pageNum]
      };
      const res = await this._dsoCall(dso, "select", false);
      this.dayShiftList = [...this.dayShiftList, ...res];
    },

    async getNightShiftList(pageNum) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_MECA080_NOCACHE",
        para: ["N", pageNum]
      };
      const res = await this._dsoCall(dso, "select", false);
      this.nightShiftList = [...this.nightShiftList, ...res];
    },    

    selectEmp(type, item) {
      this.selectedEmp = {...item};      
      Object.assign(this.selectedEmp, { _key: `${type}-${item.PK}` });
    },

    openChangeLineChargerDialog() {
      if(!this.selectedEmp.PK) {
        this.showNotification("danger", this.$t("please_select_an_employee"), "");
        return;
      };
      this.$refs.changeLineChargerDialogRefs.show();
    },

    async loadEmpByLineGrp(lineGrp) {
      if(this.selectedLineGrp === lineGrp) {
        this.selectedLineGrp = "";
      } else {
        this.selectedLineGrp = lineGrp;
      }
    },

    async onCloseChangeLineChargerDialog() {
      await this.getData();
    }
  },
};
</script>